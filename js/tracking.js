<script>
    // ============================================
    // CONVERSION TRACKING - META PIXEL + UTIMIFY
    // ============================================

    // CONFIGURATION - Replace with your IDs
    const CONFIG = {
        metaPixelId: '1485802536332760',
        utimifyApiKey: '95OzzsEqSzzypHj8xVad71eaNkDA540JxXkd',
        utimifyApiUrl: 'https://api.utmify.com.br/api-credentials/orders'
    };

    // ============================================
    // META PIXEL TRACKING
    // ============================================
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');

    function initMetaPixel(pixelId) {
        fbq('init', pixelId);
    }

    // Track Purchase Event
    function trackPurchase(eventData) {
        fbq('track', 'Purchase', eventData);
        console.log('Purchase tracked:', eventData);
    }

    // Track Lead Event
    function trackLead(eventData) {
        fbq('track', 'Lead', eventData);
        console.log('Lead tracked:', eventData);
    }

    // ============================================
    // UTIMIFY WEBHOOK
    // ============================================
    function sendToUtimify(orderData) {
        const now = new Date();
        const createdAt = now.getFullYear() + '-' + 
            String(now.getMonth() + 1).padStart(2, '0') + '-' + 
            String(now.getDate()).padStart(2, '0') + ' ' + 
            String(now.getHours()).padStart(2, '0') + ':' + 
            String(now.getMinutes()).padStart(2, '0') + ':' + 
            String(now.getSeconds()).padStart(2, '0');
        
        const urlParams = new URLSearchParams(window.location.search);
        const utmSource = urlParams.get('utm_source') || urlParams.get('src') || null;
        const utmCampaign = urlParams.get('utm_campaign') || null;
        
        const productsForUtimify = (orderData.products || []).map(p => ({
            id: p.id,
            name: p.name,
            planId: null,
            planName: null,
            quantity: 1,
            priceInCents: (p.price || 0) * 100
        }));
        
        fetch(CONFIG.utimifyApiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-token': CONFIG.utimifyApiKey
            },
            body: JSON.stringify({
                orderId: orderData.order_id,
                platform: 'Stripe',
                paymentMethod: 'credit_card',
                status: 'paid',
                createdAt: createdAt,
                customer: {
                    name: orderData.customer?.name || 'Customer',
                    email: orderData.customer?.email || 'customer@example.com',
                    phone: null,
                    document: null,
                    country: 'ZA',
                    ip: null
                },
                products: productsForUtimify,
                trackingParameters: {
                    src: utmSource,
                    sck: null,
                    utm_source: utmSource,
                    utm_campaign: utmCampaign,
                    utm_medium: null,
                    utm_content: null,
                    utm_term: null
                },
                commission: {
                    totalPriceInCents: (orderData.total || 0) * 100,
                    gatewayFeeInCents: 0,
                    userCommissionInCents: 0,
                    currency: orderData.currency || 'ZAR'
                }
            })
        })
        .then(response => response.json())
        .then(data => console.log('Utimify webhook sent:', data))
        .catch(error => console.error('Utimify error:', error));
    }

    // ============================================
    // ORDER DATA FORMAT
    // ============================================
    function getOrderData() {
        const urlParams = new URLSearchParams(window.location.search);
        
        return {
            order_id: 'ORD-' + new Date().getFullYear() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
            products: window.products || [],
            total: window.orderTotal || 0,
            currency: 'ZAR',
            customer: {
                email: urlParams.get('email') || 'customer@example.com',
                name: urlParams.get('name') || 'Customer'
            },
            source: window.location.href,
            timestamp: new Date().toISOString()
        };
    }

    // ============================================
    // AUTO-TRACK ON THANK YOU PAGE
    // ============================================
    function initTracking(pixelId, orderTotal, products) {
        // Initialize Meta Pixel
        initMetaPixel(pixelId);
        window.products = products;
        window.orderTotal = orderTotal;

        // Get order data
        const orderData = getOrderData();
        orderData.total = orderTotal;
        orderData.products = products;

        // Track purchase in Meta Pixel
        trackPurchase({
            value: orderTotal,
            currency: 'ZAR',
            content_ids: products.map(p => p.id),
            contents: products.map(p => ({ id: p.id, quantity: 1 })),
            num_items: products.length
        });

        // Send to Utimify
        sendToUtimify(orderData);
    }

    // ============================================
    // EXAMPLE USAGE ON THANK YOU PAGE
    // ============================================
    // Paste this before </body> on thank you pages:
    //
    // initTracking(
    //     'YOUR_PIXEL_ID',    // Meta Pixel ID
    //     197,                // Order total in ZAR
    //     [
    //         { id: '197', name: 'Digital Marketing Course', price: 197 },
    //         { id: 'order_bump', name: '10x Your Results', price: 57 }
    //     ]
    // );
</script>