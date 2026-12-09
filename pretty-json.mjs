let input = '';
process.stdin.setEncoding('utf8');
for await (const chunk of process.stdin) {
  input += chunk;
}
const data = JSON.parse(input);
process.stdout.write(`${JSON.stringify(data, null, 2)}\n`);
