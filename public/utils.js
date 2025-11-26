// Função que retorna a URL do avatar
export function getDiscordAvatar(userId, avatarHash) {
  // Se tiver avatar customizado
  if (avatarHash) {
    return `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.png?size=256`;
  } else {
    // Avatar padrão do Discord (dependendo do número do userId)
    const defaultAvatarNumber = parseInt(userId) % 5;
    return `https://cdn.discordapp.com/embed/avatars/${defaultAvatarNumber}.png`;
  }
}