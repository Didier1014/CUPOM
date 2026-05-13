# Guide to Configure Tracking

## 1. META PIXEL (Facebook Ads)

### Step 1: Get Your Pixel ID
1. Go to [Facebook Events Manager](https://business.facebook.com/events_manager)
2. Create or select your Pixel
3. Copy the Pixel ID (format: `XXXXXXXXX`)

### Step 2: Update the Code
In each thank you page, find this line and replace `YOUR_PIXEL_ID_HERE`:

```javascript
const META_PIXEL_ID = 'YOUR_PIXEL_ID_HERE';
```

Replace with your actual Pixel ID:
```javascript
const META_PIXEL_ID = '1485802536332760';
```

---

## 2. UTIMIFY INTEGRATION

### Option A: Stripe Webhook (Recommended)

1. Login to Utimify
2. Go to Settings → Webhooks
3. Create new webhook:
   - **URL**: Your Stripe webhook URL from Utimify
   - **Events**: `checkout.session.completed`
4. Copy the API key

### Option B: Direct API Call

Update this section in each thank you page:

```javascript
const UTIMIFY_API_KEY = '95OzzsEqSzzypHj8xVad71eaNkDA540JxXkd';
const UTIMIFY_API_URL = 'https://api.utmify.com.br/api-credentials/orders';
const UTIMIFY_API_URL = 'https://api.utmify.com.br/api-credentials/orders';

function sendToUtimify() {
    fetch(UTIMIFY_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-token': UTIMIFY_API_KEY
        },
        body: JSON.stringify({
            orderId: orderId,
            productId: '197',
            productName: 'Product Name',
            price: orderTotal,
            currency: 'ZAR',
            status: 'paid',
            paymentMethod: 'credit_card',
            platform: 'Stripe',
            createdAt: new Date().toISOString()
        })
    });
}
```

**Where to get Utimify API Key:**
1. Login to https://utmify.com.br
2. Go to **Integrações → Webhooks → Credenciais de API**
3. Click **Adicionar Credencial** → **Criar Credencial**
4. Copy the API Token (format: `KVxxx...`)

---

## 3. TRACKED EVENTS

### Purchase Event (Thank You Page)
When customer lands on thank you page:
- `fbq('track', 'Purchase', {...})` is fired
- Sends: value, currency, content_ids, contents, num_items, order_id

### Custom Events You Can Add:

```javascript
// Track when customer adds upsell
fbq('track', 'AddToCart', {
    value: 219,
    currency: 'ZAR',
    content_name: 'Lifetime Access'
});

// Track lead signups
fbq('track', 'Lead');

// Track page views
fbq('track', 'PageView');
```

---

## 4. FILE LOCATIONS

| Page | Path |
|------|------|
| Product | `/pages/product/197.html` |
| Upsell | `/pages/offer/upsell-297.html` |
| Downsell | `/pages/offer/downsell-197.html` |
| Thank You (Main) | `/pages/thank-you/197.html` |
| Thank You (Upsell) | `/pages/thank-you/297.html` |
| Thank You (Downsell) | `/pages/thank-you/197-downsell.html` |

---

## 5. TESTING

### Facebook Pixel Helper
- Install [Facebook Pixel Helper Chrome Extension](https://chrome.google.com/webstore/detail/facebook-pixel-helper)
- Visit thank you page
- Check if "Purchase" event fires

### Browser Console
Open Developer Tools (F12) → Console to see:
```
Purchase tracked: {orderId, total: 254, products: [...]}
```

---

## 6. IMPORTANT NOTES

1. **Replace Pixel ID in ALL thank you pages** - Each page may have different products
2. **Order Bump Tracking** - The 197.html includes both main product + order bump
3. **Currency** - Always use `ZAR` for South African Rand
4. **Value Format** - Use integer (254) not (254.00)