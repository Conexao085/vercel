import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, BookOpen, AlertTriangle, Users, Gavel, Heart } from "lucide-react"
import Link from "next/link"

export default function RegrasPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <Link href="/">
                <Button variant="ghost" className="mb-6 apple-button">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar ao Início
                </Button>
              </Link>

              <div className="flex items-center justify-center mb-4">
                <BookOpen className="w-8 h-8 text-accent mr-3" />
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Regras da Cidade</h1>
              </div>

              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Conheça as regras essenciais para uma experiência de roleplay incrível e respeitosa para todos
              </p>

              <div className="mt-6 text-sm text-muted-foreground">Versão 3.2 - Atualizada em 15 de Janeiro de 2024</div>
            </div>

            {/* Quick Navigation */}
            <Card className="glass-card p-6 mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Navegação Rápida</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button variant="outline" size="sm" className="apple-button bg-transparent">
                  <a href="#roleplay">Roleplay</a>
                </Button>
                <Button variant="outline" size="sm" className="apple-button bg-transparent">
                  <a href="#comportamento">Comportamento</a>
                </Button>
                <Button variant="outline" size="sm" className="apple-button bg-transparent">
                  <a href="#economia">Economia</a>
                </Button>
                <Button variant="outline" size="sm" className="apple-button bg-transparent">
                  <a href="#punicoes">Punições</a>
                </Button>
              </div>
            </Card>

            {/* Content */}
            <div className="space-y-8">
              {/* Regras Gerais */}
              <Card className="glass-card p-8" id="roleplay">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-2 text-accent" />
                  1. Regras de Roleplay
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                      <Badge className="mr-2 bg-green-500">OBRIGATÓRIO</Badge>
                      1.1 Interpretação de Personagem
                    </h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Mantenha sempre a interpretação do seu personagem (IC - In Character)</li>
                      <li>Crie uma história de fundo coerente e interessante</li>
                      <li>Não mude drasticamente a personalidade sem justificativa</li>
                      <li>Respeite as limitações físicas e mentais do seu personagem</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                      <Badge className="mr-2 bg-red-500">PROIBIDO</Badge>
                      1.2 Metagaming
                    </h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Não use informações obtidas fora do jogo (Discord, streams, etc.)</li>
                      <li>Não use informações de outros personagens que o seu não saberia</li>
                      <li>Não revele informações do seu personagem em chats OOC</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                      <Badge className="mr-2 bg-red-500">PROIBIDO</Badge>
                      1.3 Powergaming
                    </h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Não force ações em outros personagens sem consentimento</li>
                      <li>Não ignore ferimentos ou consequências realistas</li>
                      <li>Não crie situações impossíveis de serem contestadas</li>
                      <li>Respeite as habilidades e limitações do seu personagem</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                      <Badge className="mr-2 bg-yellow-500">IMPORTANTE</Badge>
                      1.4 Morte de Personagem (CK - Character Kill)
                    </h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>CK só pode acontecer com autorização da administração</li>
                      <li>Situações de risco extremo podem resultar em CK</li>
                      <li>Após CK, você deve criar um novo personagem</li>
                      <li>Não é permitido transferir bens para o novo personagem</li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Comportamento */}
              <Card className="glass-card p-8" id="comportamento">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <Heart className="w-6 h-6 mr-2 text-accent" />
                  2. Regras de Comportamento
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">2.1 Respeito e Cortesia</h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Trate todos os jogadores com respeito, independente do personagem</li>
                      <li>Não use linguagem ofensiva, discriminatória ou preconceituosa</li>
                      <li>Conflitos IC não devem se tornar conflitos OOC</li>
                      <li>Seja paciente com jogadores novos</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">2.2 Comunicação</h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Use o chat de voz sempre que possível para melhor imersão</li>
                      <li>Mantenha conversas OOC no mínimo durante o roleplay</li>
                      <li>Use /ooc apenas quando necessário</li>
                      <li>Não spam ou flood nos chats</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">2.3 Conteúdo Sensível</h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Conteúdo sexual explícito é proibido</li>
                      <li>Violência extrema deve ser interpretada com responsabilidade</li>
                      <li>Temas sensíveis devem ter consentimento de todos os envolvidos</li>
                      <li>Respeite os limites dos outros jogadores</li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Economia */}
              <Card className="glass-card p-8" id="economia">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Sistema Econômico</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">3.1 Dinheiro e Transações</h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Todo dinheiro deve ser obtido através de métodos IC</li>
                      <li>Não é permitido transferir dinheiro entre personagens do mesmo jogador</li>
                      <li>Transações grandes devem ser documentadas</li>
                      <li>Lavagem de dinheiro deve ser interpretada realisticamente</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">3.2 Propriedades e Negócios</h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Propriedades devem ser usadas ativamente</li>
                      <li>Negócios inativos podem ser removidos pela administração</li>
                      <li>Preços devem ser realistas e coerentes com a economia</li>
                      <li>Monopólios artificiais são desencorajados</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">3.3 Atividades Ilegais</h3>
                    <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                      <li>Crimes devem ter consequências realistas</li>
                      <li>Não cometa crimes apenas por diversão sem roleplay</li>
                      <li>Respeite territórios de organizações criminosas</li>
                      <li>Coopere com investigações policiais quando capturado</li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Punições */}
              <Card className="glass-card p-8" id="punicoes">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <Gavel className="w-6 h-6 mr-2 text-accent" />
                  4. Sistema de Punições
                </h2>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Infrações Leves</h3>
                      <div className="space-y-2">
                        <Badge variant="outline" className="w-full justify-start">
                          1ª vez: Advertência verbal
                        </Badge>
                        <Badge variant="outline" className="w-full justify-start">
                          2ª vez: Advertência escrita
                        </Badge>
                        <Badge variant="outline" className="w-full justify-start">
                          3ª vez: Kick temporário (1 dia)
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Infrações Graves</h3>
                      <div className="space-y-2">
                        <Badge variant="destructive" className="w-full justify-start">
                          1ª vez: Ban temporário (3-7 dias)
                        </Badge>
                        <Badge variant="destructive" className="w-full justify-start">
                          2ª vez: Ban temporário (15-30 dias)
                        </Badge>
                        <Badge variant="destructive" className="w-full justify-start">
                          3ª vez: Ban permanente
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Exemplos de Infrações</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Leves:</h4>
                        <ul className="list-disc ml-4 space-y-1 text-sm text-muted-foreground">
                          <li>Pequenos breaks de roleplay</li>
                          <li>Uso excessivo de chat OOC</li>
                          <li>Atraso em responder RP</li>
                          <li>Não seguir dress code</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Graves:</h4>
                        <ul className="list-disc ml-4 space-y-1 text-sm text-muted-foreground">
                          <li>Metagaming intencional</li>
                          <li>Powergaming repetitivo</li>
                          <li>Desrespeito a outros jogadores</li>
                          <li>RDM (Random Death Match)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Recursos */}
              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Recursos e Apelações</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Se você discorda de uma punição aplicada, pode recorrer através dos seguintes canais:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>
                      <strong>Discord:</strong> Abra um ticket na categoria "Recursos"
                    </li>
                    <li>
                      <strong>Fórum:</strong> Seção de recursos e apelações
                    </li>
                    <li>
                      <strong>Email:</strong> recursos@roleplaycity.com
                    </li>
                  </ul>
                  <p>
                    <strong>Prazo:</strong> Recursos devem ser enviados em até 7 dias após a punição.
                  </p>
                </div>
              </Card>

              {/* Warning */}
              <Card className="glass-card p-6 border-amber-500/50 bg-amber-500/10">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Lembre-se</h3>
                    <p className="text-muted-foreground">
                      Estas regras existem para garantir uma experiência divertida e respeitosa para todos. O
                      desconhecimento das regras não isenta de punição. Leia-as regularmente, pois podem ser
                      atualizadas.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Contact */}
              <Card className="glass-card p-8 text-center">
                <h3 className="text-xl font-bold text-foreground mb-4">Dúvidas sobre as Regras?</h3>
                <p className="text-muted-foreground mb-6">
                  Nossa equipe de moderação está sempre disponível para esclarecer dúvidas
                </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">

  {/* Botão FALAR NO DISCORD */}
  <a
    href="https://discord.gg/seu-link-aqui"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button className="discord-button">
      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
      Falar no Discord
    </Button>
  </a>

  {/* Botão CENTRAL DE SUPORTE */}
  <a
    href="https://seu-link-de-suporte.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button variant="outline" className="apple-button bg-transparent">
      Central de Suporte
    </Button>
  </a>

</div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
