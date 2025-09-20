import amqplib from "amqplib";

async function send() {
  const connection = await amqplib.connect("amqp://localhost");
  const channel = await connection.createChannel();

  let exchangeName = "fanout_exchange";
  //   let queueName = "mail_queue";
  //   let routingKey = "mail_routing_key";

  channel.assertExchange(exchangeName, "fanout", { durable: false });

  channel.publish(
    exchangeName,
    "",
    Buffer.from("Message sent by using fanout method")
  );
  console.info("Message sent successfully");

  setTimeout(() => {
    connection.close();
  }, 500);
}

send();
