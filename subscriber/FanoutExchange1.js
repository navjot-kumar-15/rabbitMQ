import amqplib from "amqplib";

async function receiver() {
  const connection = await amqplib.connect("amqp://localhost");
  const channel = await connection.createChannel();

  let exchangeName = "fanout_exchange";
  let queueName = "fan2_queue";
  //   let routingKey = "mail_routing_key";

  channel.assertExchange(exchangeName, "fanout", { durable: false });
  channel.assertQueue(queueName, { durable: false });
  channel.bindQueue(queueName, exchangeName, "");
  channel.consume(queueName, (msg) => {
    if (msg !== null) {
      console.log("Msg", msg.content.toString());
      channel.ack(msg);
    }
  });
}

receiver();
