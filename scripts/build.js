// `vite build`, failing when the content layer or KaTeX reports a problem,
// which they otherwise only print.
import { spawn } from 'node:child_process';

const child = spawn('npx', ['vite', 'build'], { stdio: ['inherit', 'pipe', 'pipe'], env: process.env });
let output = '';
for (const stream of [child.stdout, child.stderr]) {
	stream.on('data', (chunk) => {
		output += chunk;
		process.stdout.write(chunk);
	});
}
child.on('close', (code) => {
	const problems = output
		.split('\n')
		.filter((line) => !line.includes('│') && !line.includes('output/'))
		.filter((line) => /^\s*(book|mesearch|katex)[^:]*:/i.test(line) || /KaTeX|ParseError|does not name|names no|not listed|undefined control/i.test(line));
	if (code != 0) process.exit(code ?? 1);
	if (problems.length) {
		console.error(`\n${problems.length} problem line(s) reported during the build; failing.`);
		process.exit(1);
	}
});
