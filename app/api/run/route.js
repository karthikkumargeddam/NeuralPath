import { exec } from 'child_process';
import { promisify } from 'util';
import { writeFile, unlink } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';

const execAsync = promisify(exec);

export async function POST(request) {
  try {
    const { code, cloudUrl } = await request.json();
    
    if (!code) {
      return new Response(JSON.stringify({ error: 'No code provided.' }), { status: 400 });
    }

    if (cloudUrl) {
      try {
        const url = cloudUrl.endsWith('/') ? `${cloudUrl}execute` : `${cloudUrl}/execute`;
        
        // Disable strict SSL verification just in case localtunnel certs have issues on local machine
        const colabResponse = await fetch(url, {
          method: 'POST',
          headers: { 
             'Content-Type': 'application/json',
             'Bypass-Tunnel-Reminder': 'true'
          },
          body: JSON.stringify({ code })
        });
        
        if (!colabResponse.ok) {
           return new Response(JSON.stringify({ error: `[Cloud Error] Request failed with status ${colabResponse.status}: ${colabResponse.statusText}` }), { status: 200 });
        }
        
        const data = await colabResponse.json();
        return new Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json' } });
      } catch (err) {
        return new Response(JSON.stringify({ error: `[Cloud Connection Error] Failed to connect to your Cloud tunnel: ${err.message}. Make sure your tunnel is running in the cloud provider and the URL is correct.` }), { status: 200 });
      }
    }

    const filename = `sandbox_${Date.now()}_${Math.random().toString(36).substring(7)}.py`;
    const filepath = join(tmpdir(), filename);

    await writeFile(filepath, code, 'utf-8');

    let output = '';
    let errorOutput = '';

    try {
      // Increased timeout to 45 seconds to handle heavy ML library imports (like PyTorch)
      const { stdout, stderr } = await execAsync(`python "${filepath}"`, { timeout: 45000 });
      output = stdout;
      errorOutput = stderr;
    } catch (error) {
      // If it crashes or times out, we catch it here
      output = error.stdout || '';
      
      if (error.killed) {
         errorOutput = `[Timeout] The execution exceeded the 45-second time limit and was killed.\nThis often happens the first time you import large libraries like PyTorch or Pandas. Try running it again!`;
      } else if (error.stderr) {
         errorOutput = error.stderr;
      } else {
         errorOutput = `${error.message}\n(Make sure 'python' is added to your system PATH and works in your terminal)`;
      }
    } finally {
      // Clean up the temporary file
      try {
        await unlink(filepath);
      } catch (e) {
        console.error("Failed to clean up temp file:", e);
      }
    }

    return new Response(JSON.stringify({ output, error: errorOutput }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
