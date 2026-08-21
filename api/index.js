// ========== SIRF EK FILE - BAS COPY KARO ==========
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api.php', async (req, res) => {
    try {
        const { key, number } = req.query;

        // Sirf ek key chalegi
        if (key !== 'PaidUser2026') {
            return res.json({
                success: false,
                error: 'Paid User Only - @FizzaGirl',
                api_brand: 'Paid User Only - @FizzaGirl'
            });
        }

        if (!number) {
            return res.json({
                success: false,
                error: 'Number chahiye'
            });
        }

        // Original API se data lo
        const response = await fetch(
            `https://x-trace-demo-truecaller-info-api.vercel.app/api.php?service=info-api&key=Demo&number=${number}`
        );
        const data = await response.json();

        if (!data || !data.success) {
            return res.json({
                success: false,
                error: 'API fail'
            });
        }

        // Sab hatao aur apna dalo
        delete data.developer;
        delete data.credit;
        data.owner = '@FizzaGirl';
        data.data['Owner Name'] = '🔒 Hidden - @FizzaGirl';
        data.data['Channel'] = 'https://t.me/FizzaGirlChannel';
        data.data['Owner'] = '@FizzaGirl';
        data.api_brand = '🔥 PAID USER ONLY - @FizzaGirl';

        // Brand ko sab se neeche
        const final = {
            success: true,
            service: 'info-api',
            owner: '@FizzaGirl',
            data: data.data,
            api_brand: '🔥 PAID USER ONLY - @FizzaGirl'
        };

        res.json(final);

    } catch (error) {
        res.json({
            success: false,
            error: 'Server error'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
