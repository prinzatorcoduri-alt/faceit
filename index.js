const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const axios = require('axios');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const FACEIT_API_KEY = process.env.FACEIT_API_KEY;

client.once('ready', () => {
  console.log(`✅ Bot FACEIT online: ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'faceit') {
    const nickname = interaction.options.getString('nickname');

    try {
      const res = await axios.get(
        `https://open.faceit.com/data/v4/players?nickname=${nickname}`,
        { headers: { Authorization: `Bearer ${FACEIT_API_KEY}` } }
      );

      const p = res.data;
      const cs2 = p.games.cs2;

      if (!cs2) {
        return interaction.reply({
          content: "❌ Acest jucător nu are CS2 pe FACEIT.",
          ephemeral: true
        });
      }

      const embed = new EmbedBuilder()
        .setColor(0xFF5500)
        .setTitle(`🎮 Statistici FACEIT — ${p.nickname}`)
        .setThumbnail(p.avatar || null)
        .addFields(
          { name: "🔥 Level CS2", value: `${cs2.skill_level}`, inline: true },
          { name: "📊 ELO", value: `${cs2.faceit_elo}`, inline: true },
          { name: "🌍 Țară", value: p.country.toUpperCase(), inline: true }
        )
        .setFooter({ text: "FACEIT BOT • CS2 • România" })
        .setTimestamp();

      interaction.reply({ embeds: [embed] });

    } catch (e) {
      interaction.reply({
        content: "❌ Jucător FACEIT negăsit.",
        ephemeral: true
      });
    }
  }
});

client.login(DISCORD_TOKEN);
