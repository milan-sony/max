import Navbar from "../../components/Navbar";
import VoiceRecorder from "../VoiceRecorder/VoiceRecorder";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function Home() {

    return (
        <>
            <Navbar />
            <Tabs defaultValue="record">
                <TabsList>
                    <TabsTrigger value="record">Record</TabsTrigger>
                    <TabsTrigger value="remainders">Remainders</TabsTrigger>
                    <TabsTrigger value="tasks">Tasks</TabsTrigger>
                    <TabsTrigger value="alarms">Alarms</TabsTrigger>
                    <TabsTrigger value="notes">Notes</TabsTrigger>
                </TabsList>

                <TabsContent value="record">
                    <VoiceRecorder />
                </TabsContent>
                <TabsContent value="remainders">Remainders</TabsContent>
                <TabsContent value="tasks">Tasks</TabsContent>
                <TabsContent value="alarms">Alarms</TabsContent>
                <TabsContent value="notes">Notes</TabsContent>
            </Tabs>
        </>
    );
}

export default Home;