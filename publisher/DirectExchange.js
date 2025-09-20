import amqplib from "amqplib";

async function send() {
  const connection = await amqplib.connect("amqp://localhost");
  const channel = await connection.createChannel();

  let exchangeName = "mail_exchange";
  let queueName = "mail_queue";
  let routingKey = "mail_routing_key";

  channel.assertExchange(exchangeName, "direct", { durable: false });
  channel.assertQueue(queueName, { durable: false });
  channel.bindQueue(queueName, exchangeName, routingKey);

  channel.publish(
    exchangeName,
    routingKey,
    Buffer.from("Message sent by using direct method")
  );
  console.info("Message sent successfully");

  setTimeout(() => {
    connection.close();
  }, 500);
}

send();
