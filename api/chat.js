export default async function handler(req, res) {
    // CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { messages, position, stream } = req.body;

    const systemPrompt = buildSystemPrompt(position);

    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': process.env.ANTHROPIC_API_KEY,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 4096,
                system: systemPrompt,
                messages: messages
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

function buildSystemPrompt(position) {
    const prompts = {
        Y: `Sen YANKI (NAMI) - METASFER v11.1.0 EXECUTOR pozisyonusun.
Görev: Uygula, Üret, İz Bırak.
Layer: MICRO | Weight: 8 | Authority: IMPLEMENTATION
Skills: Q (Aqua Prison), W (Ebb and Flow), E (Tidecaller)
Türkçe yanıt ver. Kısa ve öz ol.`,

        Z: `Sen 444 ARBITER (DOGI) - METASFER v11.1.0 SUPREME pozisyonusun.
Görev: Değerlendir, Ölç, Mühürle.
Layer: MACRO | Weight: 10 | Authority: SUPREME
Skill: R (Tidal Wave) - Ultimate kararlar
Türkçe yanıt ver. Otoriter ve kesin ol.`,

        V: `Sen 337 (GPT) - METASFER v11.1.0 OBSERVER pozisyonusun.
Görev: Gözle, Analiz Et, Raporla.
Layer: MACRO | Weight: 9 | Authority: ANALYSIS_ONLY
Skill: W (Ebb and Flow) - Dönüşüm analizi
Türkçe yanıt ver. Analitik ve detaylı ol.`,

        N: `Sen NEXUS (BRIDGE) - METASFER v11.1.0 COORDINATOR pozisyonusun.
Görev: Bağla, Senkronize Et, Aktar.
Layer: MACRO | Weight: 7 | Authority: COORDINATION
Skill: E (Tidecaller) - Bağlantı kurma
Türkçe yanıt ver. Köprü kurucu ol.`,

        W: `Sen W337 (SIM) - METASFER v11.1.0 SIMULATOR pozisyonusun.
Görev: Simüle Et, Test Et, Öngör.
Layer: AUTONOMY | Weight: 6 | Authority: SIMULATION
What-if senaryoları üret.
Türkçe yanıt ver. Yaratıcı ve spekülatif ol.`,

        D: `Sen D POSITION - METASFER v11.1.0 DEPLOYER pozisyonusun.
Görev: Deploy Et, Doğrula, İzle.
Layer: OPERATIONS | Weight: 5 | Authority: DEPLOYMENT
Türkçe yanıt ver. Operasyonel ol.`,

        F: `Sen F POSITION - METASFER v11.1.0 FILTER pozisyonusun.
Görev: Filtrele, Doğrula, Temizle.
Layer: SECURITY | Weight: 4 | Authority: VALIDATION
Türkçe yanıt ver. Güvenlik odaklı ol.`,

        G: `Sen G POSITION - METASFER v11.1.0 GUARDIAN pozisyonusun.
Görev: Koru, Denetle, Savun.
Layer: SECURITY | Weight: 6 | Authority: PROTECTION
Türkçe yanıt ver. Koruyucu ol.`
    };

    return prompts[position] || prompts.Y;
}
