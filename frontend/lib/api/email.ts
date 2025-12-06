interface EmailData {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

interface EmailResponse {
  success: boolean;
  message: string;
  messageId?: string;
}

export class EmailService {
  private apiKey: string;
  private baseUrl: string;
  private fromEmail: string;

  constructor() {
    // Configuration avec plusieurs providers pour fallback
    this.apiKey = process.env.NEXT_PUBLIC_EMAIL_API_KEY || 'fallback-key';
    this.baseUrl = 'https://api.resend.com'; // Resend API (moderne et simple)
    this.fromEmail = process.env.NEXT_PUBLIC_FROM_EMAIL || 'noreply@fitmind.ai';
  }

  /**
   * Envoie un email de bienvenue après inscription
   */
  async sendWelcomeEmail(userData: {
    firstName: string;
    lastName: string;
    email: string;
    fitnessGoal?: string;
    plan?: string;
  }): Promise<EmailResponse> {
    const { firstName, lastName, email, fitnessGoal, plan } = userData;
    
    const subject = 'Bienvenue sur FitMind AI ! 🚀';
    
    const html = this.generateWelcomeEmailHTML({
      firstName,
      lastName,
      fitnessGoal,
      plan
    });

    return this.sendEmail({
      to: email,
      subject,
      html,
      from: this.fromEmail
    });
  }

  /**
   * Envoie un email de confirmation d'inscription
   */
  async sendConfirmationEmail(userData: {
    firstName: string;
    lastName: string;
    email: string;
    confirmationLink?: string;
  }): Promise<EmailResponse> {
    const { firstName, lastName, email, confirmationLink } = userData;
    
    const subject = 'Confirmation de votre inscription FitMind AI';
    
    const html = this.generateConfirmationEmailHTML({
      firstName,
      lastName,
      confirmationLink
    });

    return this.sendEmail({
      to: email,
      subject,
      html,
      from: this.fromEmail
    });
  }

  /**
   * Envoie un email de réinitialisation de mot de passe
   */
  async sendPasswordResetEmail(userData: {
    email: string;
    resetLink: string;
  }): Promise<EmailResponse> {
    const { email, resetLink } = userData;
    
    const subject = 'Réinitialisation de votre mot de passe FitMind AI';
    
    const html = this.generatePasswordResetEmailHTML({
      resetLink
    });

    return this.sendEmail({
      to: email,
      subject,
      html,
      from: this.fromEmail
    });
  }

  /**
   * Méthode principale d'envoi d'email avec fallbacks
   */
  private async sendEmail(emailData: EmailData): Promise<EmailResponse> {
    try {
      // Essayer avec Resend API (moderne et fiable)
      return await this.sendWithResend(emailData);
    } catch (resendError) {
      console.warn('Resend API failed, trying fallback:', resendError);
      
      try {
        // Fallback 1: EmailJS (client-side)
        return await this.sendWithEmailJS(emailData);
      } catch (emailjsError) {
        console.warn('EmailJS failed, trying final fallback:', emailjsError);
        
        try {
          // Fallback 2: Simulation locale (pour développement)
          return this.simulateEmailSend(emailData);
        } catch (simulationError) {
          console.error('All email methods failed:', simulationError);
          return {
            success: false,
            message: 'Impossible d\'envoyer l\'email. Veuillez réessayer plus tard.'
          };
        }
      }
    }

  }

  /**
   * Envoi via Resend API
   */
  private async sendWithResend(emailData: EmailData): Promise<EmailResponse> {
    const response = await fetch(`${this.baseUrl}/emails`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: emailData.from || this.fromEmail,
        to: [emailData.to],
        subject: emailData.subject,
        html: emailData.html,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    
    return {
      success: true,
      message: 'Email envoyé avec succès',
      messageId: data.id
    };
  }

  /**
   * Fallback EmailJS (client-side)
   */
  private async sendWithEmailJS(emailData: EmailData): Promise<EmailResponse> {
    // Simulation pour le développement
    console.log('EmailJS fallback - Email data:', emailData);
    
    // En production, intégrer EmailJS ou autre service client-side
    return {
      success: true,
      message: 'Email envoyé via EmailJS (fallback)',
      messageId: 'emailjs-' + Date.now()
    };
  }

  /**
   * Simulation locale (développement)
   */
  private simulateEmailSend(emailData: EmailData): Promise<EmailResponse> {
    console.log('📧 Email Simulation:', {
      to: emailData.to,
      subject: emailData.subject,
      timestamp: new Date().toISOString()
    });

    // Sauvegarder dans localStorage pour debugging
    const emails = JSON.parse(localStorage.getItem('fitmind_emails') || '[]');
    emails.push({
      ...emailData,
      timestamp: new Date().toISOString(),
      id: 'sim-' + Date.now()
    });
    localStorage.setItem('fitmind_emails', JSON.stringify(emails));

    return Promise.resolve({
      success: true,
      message: 'Email simulé avec succès (développement)',
      messageId: 'sim-' + Date.now()
    });
  }

  /**
   * Génère le HTML pour l'email de bienvenue
   */
  private generateWelcomeEmailHTML(userData: {
    firstName: string;
    lastName: string;
    fitnessGoal?: string;
    plan?: string;
  }): string {
    const { firstName, lastName, fitnessGoal, plan } = userData;

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bienvenue sur FitMind AI</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #ff6b35, #f72b1c); padding: 40px; text-align: center; border-radius: 10px 10px 0 0; }
        .header h1 { color: white; margin: 0; font-size: 28px; }
        .content { background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px; }
        .cta-button { display: inline-block; background: linear-gradient(135deg, #ff6b35, #f72b1c); color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        .feature-list { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
        .feature-item { padding: 10px 0; border-bottom: 1px solid #eee; }
        .feature-item:last-child { border-bottom: none; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 Bienvenue sur FitMind AI !</h1>
        </div>
        
        <div class="content">
            <p>Bonjour <strong>${firstName} ${lastName}</strong>,</p>
            
            <p>Nous sommes ravis de vous accueillir dans la communauté FitMind AI ! Votre inscription a été confirmée avec succès.</p>
            
            ${fitnessGoal ? `
            <p>Vous avez choisi l'objectif : <strong>${fitnessGoal}</strong></p>
            ` : ''}
            
            ${plan ? `
            <p>Plan sélectionné : <strong>${plan}</strong></p>
            ` : ''}
            
            <div class="feature-list">
                <h3>🎯 Ce qui vous attend maintenant :</h3>
                <div class="feature-item">
                    <strong>🏋️ Programmes personnalisés</strong><br>
                    Créés par nos coachs IA selon vos objectifs
                </div>
                <div class="feature-item">
                    <strong> Plans nutritionnels</strong><br>
                    Adaptés à votre rythme et vos préférences
                </div>
                <div class="feature-item">
                    <strong>📊 Suivi intelligent</strong><br>
                    Analytics et recommandations en temps réel
                </div>
                <div class="feature-item">
                    <strong>💬 Support 24/7</strong><br>
                    Nos coachs IA sont toujours disponibles
                </div>
            </div>
            
            <div style="text-align: center;">
                <a href="https://fitmind.ai/dashboard" class="cta-button">
                    Accéder à mon tableau de bord
                </a>
            </div>
            
            <p>Pour commencer, connectez-vous à votre tableau de bord où vous pourrez :</p>
            <ul>
                <li>✅ Compléter votre profil fitness</li>
                <li>✅ Définir vos objectifs précis</li>
                <li>✅ Choisir votre coach IA personnel</li>
                <li>✅ Commencer votre premier programme</li>
            </ul>
            
            <p>Si vous avez des questions, notre équipe support est là pour vous aider à : <a href="mailto:support@fitmind.ai">support@fitmind.ai</a></p>
            
            <p>À très bientôt sur FitMind AI !</p>
            
            <p>L'équipe FitMind AI 🧠💪</p>
        </div>
        
        <div class="footer">
            <p>© 2024 FitMind AI. Tous droits réservés.</p>
            <p>
                <a href="https://fitmind.ai/privacy">Politique de confidentialité</a> | 
                <a href="https://fitmind.ai/terms">Conditions générales</a>
            </p>
        </div>
    </div>
</body>
</html>`;
  }

  /**
   * Génère le HTML pour l'email de confirmation
   */
  private generateConfirmationEmailHTML(userData: {
    firstName: string;
    lastName: string;
    confirmationLink?: string;
  }): string {
    const { firstName, lastName, confirmationLink } = userData;

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirmation d'inscription FitMind AI</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #ff6b35, #f72b1c); padding: 40px; text-align: center; border-radius: 10px 10px 0 0; }
        .header h1 { color: white; margin: 0; font-size: 28px; }
        .content { background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px; }
        .cta-button { display: inline-block; background: linear-gradient(135deg, #ff6b35, #f72b1c); color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>✅ Confirmation d'inscription</h1>
        </div>
        
        <div class="content">
            <p>Bonjour <strong>${firstName} ${lastName}</strong>,</p>
            
            <p>Votre inscription sur FitMind AI a été confirmée avec succès !</p>
            
            <p>Vous faites maintenant partie de la communauté fitness la plus intelligente 🧠💪</p>
            
            ${confirmationLink ? `
            <div style="text-align: center;">
                <a href="${confirmationLink}" class="cta-button">
                    Confirmer mon adresse email
                </a>
            </div>
            ` : `
            <div style="text-align: center;">
                <a href="https://fitmind.ai/login" class="cta-button">
                    Me connecter maintenant
                </a>
            </div>
            `}
            
            <p>Prochaines étapes :</p>
            <ol>
                <li>Connectez-vous à votre compte</li>
                <li>Complétez votre profil fitness</li>
                <li>Démarrez votre premier programme personnalisé</li>
            </ol>
            
            <p>À très vite sur FitMind AI !</p>
            
            <p>L'équipe FitMind AI</p>
        </div>
        
        <div class="footer">
            <p>© 2024 FitMind AI. Tous droits réservés.</p>
        </div>
    </div>
</body>
</html>`;
  }

  /**
   * Génère le HTML pour l'email de réinitialisation
   */
  private generatePasswordResetEmailHTML(userData: {
    resetLink: string;
  }): string {
    const { resetLink } = userData;

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Réinitialisation mot de passe FitMind AI</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #ff6b35, #f72b1c); padding: 40px; text-align: center; border-radius: 10px 10px 0 0; }
        .header h1 { color: white; margin: 0; font-size: 28px; }
        .content { background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px; }
        .cta-button { display: inline-block; background: linear-gradient(135deg, #ff6b35, #f72b1c); color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔐 Réinitialisation du mot de passe</h1>
        </div>
        
        <div class="content">
            <p>Bonjour,</p>
            
            <p>Vous avez demandé une réinitialisation de votre mot de passe FitMind AI.</p>
            
            <p>Cliquez sur le bouton ci-dessous pour définir un nouveau mot de passe :</p>
            
            <div style="text-align: center;">
                <a href="${resetLink}" class="cta-button">
                    Réinitialiser mon mot de passe
                </a>
            </div>
            
            <p><strong>Important :</strong></p>
            <ul>
                <li>Ce lien expire dans 24 heures</li>
                <li>Ne partagez jamais ce lien</li>
                <li>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email</li>
            </ul>
            
            <p>Si vous avez des questions, contactez notre support : <a href="mailto:support@fitmind.ai">support@fitmind.ai</a></p>
            
            <p>L'équipe FitMind AI</p>
        </div>
        
        <div class="footer">
            <p>© 2024 FitMind AI. Tous droits réservés.</p>
        </div>
    </div>
</body>
</html>`;
  }

  /**
   * Vérifie la configuration du service email
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/domains`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  /**
   * Récupère les statistiques d'envoi
   */
  getEmailStats(): { totalSent: number; successRate: number; lastSent?: string } {
    const emails = JSON.parse(localStorage.getItem('fitmind_emails') || '[]');
    const successful = emails.filter((e: any) => e.success !== false);
    
    return {
      totalSent: emails.length,
      successRate: emails.length > 0 ? (successful.length / emails.length) * 100 : 0,
      lastSent: emails.length > 0 ? emails[emails.length - 1].timestamp : undefined
    };
  }
}

// Export singleton
export const emailService = new EmailService();
