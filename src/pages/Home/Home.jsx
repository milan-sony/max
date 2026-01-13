import { useState } from "react";
import { useVoice } from "../../hooks/useVoice";
import { speak } from "../../services/tts";

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import Navbar from "../../components/Navbar";

function Home() {
    const [text, setText] = useState("");
    const [reply, setReply] = useState("");

    const recognition = useVoice(setText);

    const send = async () => {
        const res = await fetch("http://localhost:3000/api/v1/assistant", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: text })
        });

        const data = await res.json();
        setReply(data.message);
        speak(data.message);
    };

    return (
        <>
            <Navbar />

            <div className="p-2 flex flex-col gap-2 max-w-xl mx-auto mt-20">
                <Button onClick={() => recognition.start()} className="mb-5 text-sm font-roboto-mono">🎤 Speak</Button>
                <p className="font-roboto-mono text-sm text-center text-neutral-500 uppercase mb-5">Or</p>
                <Input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    style={{ width: "100%" }}
                    placeholder="Type your message here..."
                    className="font-roboto-mono"
                />
                <Button onClick={send} className="mt-2 text-sm font-roboto-mono">🚀 Send</Button>
                <p className="font-roboto-mono text-sm mt-5">Assistant replay: {reply}</p>
            </div>

        </>
    );
}

export default Home;
