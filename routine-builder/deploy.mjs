// deployment script
// build the project into dist/
// connect to the server over secure ftp
// wipe the old index.html and assets/ content
// replace with the new build

import SftpClient from "ssh2-sftp-client";
import {execSync} from "node:child_process";

const {FTP_HOST, FTP_USER, FTP_PASS, REMOTE_DIR = "public_html"} = process.env;

async function deploy() {
    console.log("Building project");
    execSync("npm run build");

    // create sftp connection
    const client = new SftpClient();

    try {
        await client.connect({
            host: FTP_HOST,
            port: 22,
            username: FTP_USER,
            password: FTP_PASS,
        });


        // remove old files
        if (await client.exists(`${REMOTE_DIR}/assets`)) {
            await client.rmdir(`${REMOTE_DIR}/assets`, true); // recursive rm
        }

        if (await client.exists(`${REMOTE_DIR}/index.html`)) {
            await client.delete(`${REMOTE_DIR}/index.html`);
        }

    
        // deploy new files
        await client.uploadDir("dist", REMOTE_DIR);
        console.log("Deployed files");

    } finally {
        client.end(); // cleanup
    }
}

deploy().catch((err) => {
    console.error("Failed to deploy to brighton.domains: ", err);
    process.exit(1);
});