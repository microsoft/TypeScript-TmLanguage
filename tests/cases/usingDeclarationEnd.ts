using file = open();
const size = file.size;

await using stream = connect();
const data = await stream.read();
