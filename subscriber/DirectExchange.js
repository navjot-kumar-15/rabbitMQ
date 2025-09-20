import amqplib from "amqplib";

async function receiver() {
  const connection = await amqplib.connect("amqp://localhost");
  const channel = await connection.createChannel();

  let queueName = "mail_queue";
  channel.assertQueue(queueName, { durable: false });
  channel.consume(queueName, (msg) => {
    if (msg === null) return;

    console.log("Message content", msg.content.toString());
    channel.ack(msg);
  });

  console.info("Received successfully");
}

receiver();
