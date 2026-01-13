export function useVoice(setText) {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = (e) => {
        setText(e.results[0][0].transcript);
    };

    return recognition;
}
