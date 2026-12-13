import { spawn } from "node:child_process"

function runFFmpeg(args: string[]): Promise<void> {
    return new Promise((resolve, reject) => {
        const ffmpeg = spawn('ffmpeg', args);

        ffmpeg.stderr.on('data', (data: Buffer) => {
            process.stdout.write(data.toString());
        });

        ffmpeg.on('error', (err) => {
            reject(new Error(`Failed to start FFmpeg ${err.message}`));
        });

        ffmpeg.on('close', (code) => {
            if (code === 0) {
                resolve();
            } else {
                reject(new Error(`FFmpeg exited with code ${code}`));
            }
        });
    })
}

async function extractScenes() {
    const args = ['-i', 'input2.mp4', '-vf', "select='gt(scene,0.15)'", '-fps_mode', 'vfr', 'scene_%04d.png',];

    try {
        console.log("starting scene extraction....");
        await runFFmpeg(args)
        console.log("done");
    } catch(err) {
        console.error(err);
    }
}

extractScenes();