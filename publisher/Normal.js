import amqplib from "amqplib";

async function send() {
  const connection = await amqplib.connect("amqp://localhost");
  const channel = await connection.createChannel();

  let queue = "normal_queue";

  channel.sendToQueue(queue, Buffer.from("Hello World Normal Queue"));
}

send();
