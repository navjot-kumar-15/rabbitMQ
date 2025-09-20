import amqplib from "amqplib";

async function receiver() {
  const connection = await amqplib.connect("amqp://localhost");
  const channel = await connection.createChannel();

  let queue = "normal_queue";
  await channel.assertQueue(queue);

  channel.consume(queue, (msg) => {
    if (msg !== null) {
      console.log("Received:", msg.content.toString());
      channel.ack(msg);
    } else {
      console.log("Consumer cancelled by server");
    }
  });

  channel.sendToQueue(queue, Buffer.from("Hello World Normal Queue"));
}

receiver();
