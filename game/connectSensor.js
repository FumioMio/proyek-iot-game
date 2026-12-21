export const sensorHub = {
    isConnected: false,
    disconnectReason: "",
    lastDataTime: 0,
    data: {
        light: 0,
        distance: 0,
        sound: 0,
    },
};

if ("serial" in navigator) {
    navigator.serial.addEventListener("disconnect", () => {
        if (sensorHub.isConnected) {
            sensorHub.isConnected = false;
            sensorHub.disconnectReason = "Kabel USB ESP8266 tercabut!";
        }
    });
}

export async function connectSensor() {
    if (!("serial" in navigator)) {
        alert("Browser is not supporting serial read!");
        return false;
    }

    try {
        const port = await navigator.serial.requestPort();
        await port.open({ baudRate: 115200 });

        sensorHub.isConnected = true;
        sensorHub.disconnectReason = "";
        sensorHub.lastDataTime = Date.now();

        const textDecoder = new TextDecoderStream();
        const readableStreamClosed = port.readable.pipeTo(textDecoder.writable);
        const reader = textDecoder.readable.getReader();

        let buffer = "";

        // Pembacaan serial di latar belakang
        (async () => {
            try {
                while (true) {
                    const { value, done } = await reader.read();
                    if (done) {
                        // Stream selesai / port ditutup
                        sensorHub.isConnected = false;
                        sensorHub.disconnectReason = "Serial disconnected (close stream)";
                        break;
                    }
                    if (value) {
                        buffer += value;
                        const lines = buffer.split("\n");
                        buffer = lines.pop();

                        for (const line of lines) {
                            const cleanLine = line.trim();
                            if (!cleanLine) continue;
                            try {
                                sensorHub.data = JSON.parse(cleanLine);
                                sensorHub.lastDataTime = Date.now(); // Catat waktu data terakhir masuk
                            } catch (err) {
                                // Abaikan potongan JSON yang belum utuh
                            }
                        }
                    }
                }
            } catch (err) {
                // Terpanggil otomatis jika kabel tercabut saat sedang membaca
                sensorHub.isConnected = false;
                sensorHub.disconnectReason = "Sensor disconnect : " + err.message;
            } finally {
                reader.releaseLock();
                await readableStreamClosed.catch(() => {});
            }
        })();

        return true;
    } catch (error) {
        console.log("Connection failed! : " + error.message);
        return false;
    }
}