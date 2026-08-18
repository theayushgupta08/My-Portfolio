const run = async () => {
    try {
        const url = 'https://corsproxy.io/?' + encodeURIComponent('https://integrate.api.nvidia.com/v1/chat/completions');
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer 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`
            },
            body: JSON.stringify({
                model: 'nvidia/nemotron-3-ultra-550b-a55b',
                messages: [{role: 'user', content: 'hello'}]
            })
        });
        console.log('Status:', response.status);
        const data = await response.json();
        console.log('Response:', data);
    } catch (e) {
        console.error('Error:', e);
    }
}
run();
