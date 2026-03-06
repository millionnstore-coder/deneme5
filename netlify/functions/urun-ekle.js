// netlify/functions/urun-ekle.js
exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Sadece POST' };

    try {
        const { title, price } = JSON.parse(event.body);
        
        // Kendi PAT Anahtarın
        const SHOPIER_PAT = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJhYWVmNTExNzE5YzZkMzgyNTA2MTg0ZDJiMDZhYTg3NSIsImp0aSI6ImUwMWNiZjZiNzgzZjY2ODEwYTZiNWYyYjI3M2ExNzRmNjE2ZjExYmY0ZjA2M2E3ZjQ0YjdlNGFmNDQ4MmYzNTQ2ZDIxN2JlMzljOGYyYzIwZTJiOTFmZmFhYTk1NTRiMTY0NDk5YmNjYjZhMmYwODc2NTk5Mzg4MDY4MWU4M2FhNWYxOGVkMGEwY2E2OTdjYzQ2MGU1NWVlN2YwYjQ5MzYiLCJpYXQiOjE3NzI3Mzg0NzUsIm5iZiI6MTc3MjczODQ3NSwiZXhwIjoxOTMwNTIzMjM1LCJzdWIiOjIxMzgxNjIsInNjb3BlcyI6WyJvcmRlcnM6cmVhZCIsIm9yZGVyczp3cml0ZSIsInByb2R1Y3RzOnJlYWQiLCJwcm9kdWN0czp3cml0ZSIsInNoaXBwaW5nczpyZWFkIiwic2hpcHBpbmdzOndyaXRlIiwiZGlzY291bnRzOnJlYWQiLCJkaXNjb3VudHM6d3JpdGUiLCJwYXlvdXRzOnJlYWQiLCJyZWZ1bmRzOnJlYWQiLCJyZWZ1bmRzOndyaXRlIiwic2hvcDpyZWFkIiwic2hvcDp3cml0ZSJdfQ.JvUFrHWp3uF49nTMf1-49gkYBPcXPZ9VGrmIK-IzSBqTcP2R4wj1K2Imv_K3YItQiyPRW8ETJU1A8GDhRvoOc4CERRZsRioNDVwS_Hn2JjZlmt6wFgnPPSTgN4WJo_O2iJg1MTjTEvmfRohyJP1mngtAyaWlm_WjFnHnTjfxvLq3MZDWYEH0DDb5PdAUXQU3RZzulp2adjRTihZEFRkQXtgzHlJeGqxt3lfXDSKNtB0JzWrrykzC2AJGbd9VhkN70P6QE38ENV884ap9rrq8_1-mccGjnK6Cv94inDZdfFY12Q5DJoIH-7htVTfdRjrtbT2cfBN3xClxWQaRdSyc5g";

        const response = await fetch('https://api.shopier.com/v1/products', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${SHOPIER_PAT}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                price: parseFloat(price),
                stock: 999,
                currency: "TRY",
                type: "physical" // Dökümana uygun fiziksel ürün
            })
        });

        const data = await response.json();
        
        // KRİTİK GÜNCELLEME: Artık data.id aramıyoruz, dökümandaki hazır 'data.url' değerini alıyoruz!
        if (response.ok && data.url) {
            return {
                statusCode: 200,
                // Shopier bize direkt "https://www.shopier.com/696547" şeklinde hazır link (url) yolluyor
                body: JSON.stringify({ success: true, link: data.url })
            };
        } else {
            return {
                statusCode: response.status,
                body: JSON.stringify({ error: "Shopier Linki Alınamadı", details: data })
            };
        }
    } catch (error) {
        return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
    }
};