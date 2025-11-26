import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield, Eye, Lock, Database } from "lucide-react"
import Link from "next/link"

export default function PoliticaPrivacidadePage() {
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
                <Shield className="w-8 h-8 text-accent mr-3" />
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Política de Privacidade</h1>
              </div>

              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Sua privacidade é importante para nós. Saiba como coletamos, usamos e protegemos suas informações.
              </p>

              <div className="mt-6 text-sm text-muted-foreground">Última atualização: 15 de Janeiro de 2024</div>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <Eye className="w-6 h-6 mr-2 text-accent" />
                  1. Informações que Coletamos
                </h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Coletamos diferentes tipos de informações para fornecer e melhorar nossos serviços:</p>

                  <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Informações Fornecidas por Você:</h3>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Nome de usuário e informações de perfil</li>
                    <li>Endereço de email (se fornecido)</li>
                    <li>Informações de personagens criados</li>
                    <li>Mensagens e comunicações no servidor</li>
                    <li>Feedback e suporte técnico</li>
                  </ul>

                  <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
                    Informações Coletadas Automaticamente:
                  </h3>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Endereço IP e informações de conexão</li>
                    <li>Dados de uso e atividade no servidor</li>
                    <li>Informações do dispositivo e navegador</li>
                    <li>Logs de sistema e segurança</li>
                  </ul>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <Database className="w-6 h-6 mr-2 text-accent" />
                  2. Como Usamos suas Informações
                </h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Utilizamos suas informações para os seguintes propósitos:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>
                      <strong>Operação do Serviço:</strong> Manter e operar o servidor de roleplay
                    </li>
                    <li>
                      <strong>Experiência do Usuário:</strong> Personalizar e melhorar sua experiência
                    </li>
                    <li>
                      <strong>Comunicação:</strong> Enviar atualizações importantes e responder suporte
                    </li>
                    <li>
                      <strong>Segurança:</strong> Detectar e prevenir fraudes, abusos e violações
                    </li>
                    <li>
                      <strong>Análise:</strong> Entender como os usuários interagem com nossos serviços
                    </li>
                    <li>
                      <strong>Cumprimento Legal:</strong> Cumprir obrigações legais e regulamentares
                    </li>
                  </ul>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Compartilhamento de Informações</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, exceto nas
                    seguintes circunstâncias:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>
                      <strong>Com seu Consentimento:</strong> Quando você autoriza expressamente
                    </li>
                    <li>
                      <strong>Prestadores de Serviço:</strong> Parceiros que nos ajudam a operar o servidor
                    </li>
                    <li>
                      <strong>Requisitos Legais:</strong> Quando exigido por lei ou ordem judicial
                    </li>
                    <li>
                      <strong>Proteção de Direitos:</strong> Para proteger nossos direitos e segurança
                    </li>
                    <li>
                      <strong>Transferência de Negócios:</strong> Em caso de fusão ou aquisição
                    </li>
                  </ul>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center">
                  <Lock className="w-6 h-6 mr-2 text-accent" />
                  4. Segurança dos Dados
                </h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Criptografia de dados em trânsito e em repouso</li>
                    <li>Controles de acesso rigorosos</li>
                    <li>Monitoramento contínuo de segurança</li>
                    <li>Backups regulares e seguros</li>
                    <li>Treinamento de equipe em segurança</li>
                  </ul>
                  <p className="mt-4">
                    Embora nos esforcemos para proteger suas informações, nenhum método de transmissão ou armazenamento
                    é 100% seguro. Não podemos garantir segurança absoluta.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Seus Direitos</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Você tem os seguintes direitos em relação às suas informações pessoais:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>
                      <strong>Acesso:</strong> Solicitar uma cópia das informações que temos sobre você
                    </li>
                    <li>
                      <strong>Correção:</strong> Corrigir informações imprecisas ou incompletas
                    </li>
                    <li>
                      <strong>Exclusão:</strong> Solicitar a exclusão de suas informações pessoais
                    </li>
                    <li>
                      <strong>Portabilidade:</strong> Receber suas informações em formato estruturado
                    </li>
                    <li>
                      <strong>Objeção:</strong> Opor-se ao processamento de suas informações
                    </li>
                    <li>
                      <strong>Restrição:</strong> Solicitar limitação do processamento
                    </li>
                  </ul>
                  <p className="mt-4">
                    Para exercer esses direitos, entre em contato conosco através dos canais oficiais.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Retenção de Dados</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Mantemos suas informações pessoais apenas pelo tempo necessário para:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Fornecer nossos serviços</li>
                    <li>Cumprir obrigações legais</li>
                    <li>Resolver disputas</li>
                    <li>Fazer cumprir nossos acordos</li>
                  </ul>
                  <p className="mt-4">
                    Quando não precisarmos mais de suas informações, as excluiremos ou anonimizaremos de forma segura.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Cookies e Tecnologias Similares</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Utilizamos cookies e tecnologias similares para:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Manter você conectado ao servidor</li>
                    <li>Lembrar suas preferências</li>
                    <li>Analisar o uso do site</li>
                    <li>Melhorar a segurança</li>
                  </ul>
                  <p className="mt-4">
                    Você pode controlar o uso de cookies através das configurações do seu navegador.
                  </p>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Alterações nesta Política</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>
                    Podemos atualizar esta Política de Privacidade periodicamente. Quando fizermos alterações
                    significativas, notificaremos você através:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Aviso no servidor</li>
                    <li>Email (se fornecido)</li>
                    <li>Atualização da data nesta página</li>
                  </ul>
                </div>
              </Card>

              <Card className="glass-card p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Contato</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p>Para questões sobre esta Política de Privacidade ou suas informações pessoais:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Discord: Servidor oficial da comunidade</li>
                    <li>Email: privacidade@roleplaycity.com</li>
                    <li>
                      Área de suporte:{" "}
                      <Link href="/suporte" className="text-accent hover:underline">
                        Central de Ajuda
                      </Link>
                    </li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
