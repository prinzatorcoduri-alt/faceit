const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('faceit')
    .setDescription('Arată statistici FACEIT pentru CS2')
    .addStringOption(o =>
      o.setName('nickname')
       .setDescription('Nickname FACEIT')
       .setRequired(true)
    )
].map(c => c.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

rest.put(
  Routes.applicationCommands(process.env.CLIENT_ID),
  { body: commands }
).then(() => console.log('✅ Comanda /faceit activă'));
