// deployment script
// build the project into dist/
// connect to the server over secure ftp
// wipe the old index.html and assets/ content
// replace with the new build

import * as ftp from "basic-ftp";
import {execSync} from "node:child_process";
import { stderr } from "node:process";

const {FTP_HOST, FTP_USER, FTP_PASS, REMOTE_DIR = "public_html"} = process.env;

async function deploy() {
    console.log("Building project");
    execSync("npm run build");

    // create sftp connection
    const client = new ftp.Client();
    client.ftp.verbose = true;

    try {
        await client.access({
            host: FTP_HOST,
            user: FTP_USER,
            password: FTP_PASS,
            secure: true
        });

        await client.ensureDir(REMOTE_DIR); // make sure the path exists

        // remove old files
        await client.removeDir("assets").catch(() => {stderr("Failed to remove assets/")});
        await client.remove("index.html").catch(() => {stderr("Failed to remove index.html")});

        // deploy new files
        await client.uploadFromDir("dist");
        console.log("Deployed files");

    } finally {
        client.close(); // cleanup
    }
}

deploy().catch((err) => {
    console.error("Failed to deploy to brighton.domains: ", err);
    process.exit(1);
});