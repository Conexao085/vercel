import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, FileText, Shield, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function TermosPage() {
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
                <FileText className="w-8 h-8 text-accent mr-3" />
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Termos de Uso</h1>
              </div>

              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Leia atentamente nossos termos de uso antes de participar da nossa comunidade de roleplay
              </p>

              <div className="mt-6 text-sm text-muted-foreground">Última atualização: 15 de Janeiro de 2024</div>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <Shield className="w-6 h-6 mr-2 text-accent" />
                  1. Aceitação dos Termos
                </h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    Ao acessar e usar nosso servidor de roleplay, você concorda em cumprir e estar vinculado a estes
                    Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve usar nossos
                    serviços.
                  </p>
                  <p>
                    Estes termos se aplicam a todos os usuários do servidor, incluindo visitantes, jogadores registrados
                    e moderadores.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Descrição do Serviço</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Nosso servidor oferece uma experiência de roleplay em ambiente virtual, onde os usuários podem:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Criar e interpretar personagens fictícios</li>
                    <li>Participar de cenários de roleplay colaborativo</li>
                    <li>Interagir com outros jogadores em tempo real</li>
                    <li>Participar de eventos e atividades da comunidade</li>
                    <li>Usar sistemas de economia virtual e progressão</li>
                  </ul>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Regras de Conduta</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Todos os usuários devem seguir nossas regras de conduta:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>
                      <strong>Respeito mútuo:</strong> Trate todos os jogadores com respeito e cortesia
                    </li>
                    <li>
                      <strong>Roleplay de qualidade:</strong> Mantenha a interpretação consistente e realista
                    </li>
                    <li>
                      <strong>Proibição de metagaming:</strong> Não use informações fora do personagem
                    </li>
                    <li>
                      <strong>Sem toxicidade:</strong> Comportamentos tóxicos resultarão em punições
                    </li>
                    <li>
                      <strong>Conteúdo apropriado:</strong> Mantenha o conteúdo adequado para maiores de 16 anos
                    </li>
                  </ul>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Propriedade Intelectual</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    Todo o conteúdo do servidor, incluindo mas não limitado a textos, gráficos, logos, ícones, imagens,
                    clipes de áudio e software, é propriedade da administração do servidor ou de seus licenciadores e
                    está protegido por leis de direitos autorais.
                  </p>
                  <p>
                    Os usuários mantêm os direitos sobre seus personagens criados, mas concedem ao servidor uma licença
                    não exclusiva para usar esse conteúdo dentro do ambiente de jogo.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Privacidade e Dados</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    Respeitamos sua privacidade e nos comprometemos a proteger suas informações pessoais. Coletamos
                    apenas as informações necessárias para fornecer nossos serviços.
                  </p>
                  <p>
                    Para mais detalhes sobre como tratamos seus dados, consulte nossa
                    <Link href="/politica-privacidade" className="text-accent hover:underline">
                      Política de Privacidade
                    </Link>
                    .
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Punições e Banimentos</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    Reservamo-nos o direito de aplicar punições, incluindo advertências, suspensões temporárias ou
                    banimentos permanentes, a usuários que violem estes termos ou as regras do servidor.
                  </p>
                  <p>
                    As punições são aplicadas de acordo com a gravidade da infração e o histórico do usuário. Decisões
                    de banimento podem ser contestadas através dos canais oficiais de suporte.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Limitação de Responsabilidade</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    O servidor é fornecido "como está" e "conforme disponível". Não garantimos que o serviço será
                    ininterrupto, livre de erros ou completamente seguro.
                  </p>
                  <p>
                    Em nenhuma circunstância seremos responsáveis por danos diretos, indiretos, incidentais, especiais
                    ou consequenciais decorrentes do uso ou incapacidade de usar nossos serviços.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Modificações dos Termos</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações entrarão
                    em vigor imediatamente após a publicação no site.
                  </p>
                  <p>
                    É responsabilidade do usuário verificar periodicamente estes termos para estar ciente de quaisquer
                    alterações.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Contato</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco através:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Discord: Servidor oficial da comunidade</li>
                    <li>Email: suporte@roleplaycity.com</li>
                    <li>
                      Área de suporte:{" "}
                      <Link href="/suporte" className="text-accent hover:underline">
                        Central de Ajuda
                      </Link>
                    </li>
                  </ul>
                </div>
              </Card>

              {/* Warning */}
              <Card className="glass-card p-6 border-amber-500/50 bg-amber-500/10">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Importante</h3>
                    <p className="text-muted-foreground">
                      Ao continuar usando nossos serviços, você confirma que leu, entendeu e concorda em cumprir todos
                      os termos e condições descritos neste documento.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
