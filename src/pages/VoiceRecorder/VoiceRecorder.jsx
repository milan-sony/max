import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, PauseCircle } from "lucide-react";

export default function VoiceRecorder() {
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);
    const [recording, setRecording] = useState(false);
    const [status, setStatus] = useState("Idle");

    async function startRecording() {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

        mediaRecorderRef.current = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorderRef.current.ondataavailable = (event) => {
            audioChunksRef.current.push(event.data);
        };

        mediaRecorderRef.current.onstop = async () => {
            const audioBlob = new Blob(audioChunksRef.current, {
                type: "audio/webm"
            });
            await sendAudioToBackend(audioBlob);
        };

        mediaRecorderRef.current.start();
        setRecording(true);
        setStatus("Listening...");
    }

    function stopRecording() {
        mediaRecorderRef.current.stop();
        setRecording(false);
        setStatus("Processing...");
    }

    async function sendAudioToBackend(audioBlob) {
        try {
            const formData = new FormData();
            formData.append("audio", audioBlob, "voice.webm");

            const response = await fetch("http://localhost:3000/api/v1/assistant", {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                throw new Error("Backend error");
            }

            const audioResponseBlob = await response.blob();
            playAudio(audioResponseBlob);
            setStatus("Idle");
        } catch (err) {
            console.error(err);
            setStatus("Error");
        }
    }

    function playAudio(blob) {
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.play();
    }

    return (
        <div className="w-full max-w-sm mx-auto p-4">
            <Card className="border-0 shadow-sm dark:shadow-border/60 bg-card">
                <CardContent className="p-6 text-center space-y-4">
                    <Button
                        size="lg"
                        variant={recording ? "secondary" : "outline"}
                        className={`w-20 h-20 rounded-full p-0 transition-all duration-200 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg ring-2 ring-border/50 dark:ring-border ${recording
                                ? 'bg-accent data-[state=open]:bg-accent/80 border-accent ring-accent/30 dark:border-accent/80'
                                : 'border-2 border-border hover:bg-accent/50 dark:border-border/70 dark:hover:bg-accent/70 ring-offset-background'
                            }`}
                        onClick={recording ? stopRecording : startRecording}
                    >
                        {recording ? (
                            <PauseCircle className="h-7 w-7" />
                        ) : (
                            <Mic className="h-7 w-7" />
                        )}
                    </Button>

                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                            {recording ? "Listening" : "Tap microphone"}
                        </p>
                        <Badge
                            variant={recording ? "default" : "secondary"}
                            className="text-xs px-2 border-border/50 dark:border-border"
                        >
                            {status}
                        </Badge>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
