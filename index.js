require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const token = process.env.DISCORD_TOKEN;
const channelId = process.env.CHANNEL_ID;

const messageToSend =
  process.argv.slice(2).join(" ") ||
  process.env.MESSAGE ||
  "Halo! Pesan otomatis dari bot.";

// Fungsi untuk split pesan jika lebih dari 2000 karakter
function splitMessage(message, maxLength = 2000) {
  const parts = [];
  for (let i = 0; i < message.length; i += maxLength) {
    parts.push(message.slice(i, i + maxLength));
  }
  return parts;
}

if (!token) {
  console.error("Isikan token bot di .env");
  process.exit(1);
}
if (!channelId) {
  console.error("Isikan ID CH di .env");
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

let hasSent = false;

client.once("clientReady", async () => {
  console.log(`Bot logged in as ${client.user.tag}`);
  console.log("Guilds yang bot ada:");
  client.guilds.cache.forEach((guild) =>
    console.log(`${guild.name} (${guild.id})`)
  );

  if (hasSent) return;
  hasSent = true;

  console.log(`OTW BOSKU: ${channelId}`);

  try {
    const channel = await client.channels.fetch(channelId);

    console.log(`Channel name: ${channel.name}`);
    console.log(
      `Bot permissions in channel: ${channel
        .permissionsFor(client.user)
        .toArray()}`
    );

    if (!channel || !channel.isTextBased()) {
      console.error(
        "Channel tidak ditemukan atau bukan text-based channel. Pastikan CHANNEL_ID benar dan bot memiliki akses ke server/channel tersebut."
      );
      await client.destroy();
      process.exit(1);
    }

    const messages = splitMessage(messageToSend);

    for (const msg of messages) {
      await channel.send(msg);
    }
    console.log(`Pesan terkirim dalam ${messages.length} bagian.`);
  } catch (err) {
    console.error("Gagal mengirim pesan:", err.message);
    console.error(
      "Pastikan CHANNEL_ID benar dan bot memiliki permission untuk mengirim pesan di channel tersebut."
    );
  } finally {
    await client.destroy();
    process.exit(0);
  }
});

client.login(token).catch((err) => {
  console.error("Login gagal:", err);
  process.exit(1);
});
