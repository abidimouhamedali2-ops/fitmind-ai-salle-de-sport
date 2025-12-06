interface AIResponse {
  content: string;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  model?: string;
}

interface AIRequest {
  messages: Array<{
    role: 'user' | 'assistant' | 'system';
    content: string;
  }>;
  model?: string;
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

export class AdvancedAIService {
  private apiKey: string;
  private baseUrl: string;
  private model: string;

  constructor() {
    // Configuration avec fallback si API key non configurée
    this.apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY || 'sk-demo-key-fallback';
    this.baseUrl = 'https://api.openai.com/v1';
    this.model = 'gpt-4o-mini'; // Modèle avancé et économique
    
    console.log('🔧 AdvancedAI initialized:', {
      hasApiKey: !!this.apiKey && this.apiKey !== 'sk-demo-key-fallback',
      apiKeyLength: this.apiKey.length,
      model: this.model,
      baseUrl: this.baseUrl
    });
  }

  /**
   * Génère une réponse IA contextualisée avec historique de conversation
   */
  async generateResponse(
    userMessage: string,
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
  ): Promise<AIResponse> {
    console.log('🤖 Advanced AI generating response for:', userMessage);
    console.log('📊 User message analysis:', {
      length: userMessage.length,
      words: userMessage.split(' ').length,
      firstWord: userMessage.split(' ')[0],
      keywords: userMessage.toLowerCase().match(/\b(nutrition|entraînement|poids|musculation|perte|coaching|sommeil|récupération|motivation|débutant|programme|plan|conseil)\b/g) || []
    });
    
    try {
      // Système prompt optimisé pour fitness et coaching
      const systemPrompt = `Tu es FitMind AI, un coach personnel intelligent expert en fitness, nutrition et bien-être. 

Règles importantes:
1. Réponds de manière PERSONNALISÉE et CONTEXTUELLE à CHAQUE question spécifique
2. Adapte tes réponses selon le niveau (débutant/intermédiaire/avancé) détecté dans la question
3. Sois précis, pratique et donne des conseils actionnables
4. Si la question concerne la santé, recommande toujours de consulter un professionnel
5. Utilise un ton motivant et bienveillant
6. Structure tes réponses avec des points clairs quand approprié
7. NE JAMAIS donner la même réponse générique - adapte selon la question exacte

Question actuelle: "${userMessage}"
Historique récent disponible: ${conversationHistory.length} messages

Réponds DIRECTEMENT et SPÉCIFIQUEMENT à cette question sans réponse générique.`;

      const messages: AIRequest['messages'] = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-6), // Garde les 6 derniers messages pour contexte
        { role: 'user', content: userMessage }
      ];

      const requestBody: AIRequest = {
        messages,
        model: this.model,
        temperature: 0.9, // Augmenté pour plus de variété et créativité
        max_tokens: 800,
        stream: false
      };

      console.log('📡 Sending request to OpenAI API with payload:', {
        model: requestBody.model,
        temperature: requestBody.temperature,
        messageCount: messages.length,
        userMessagePreview: userMessage.substring(0, 50) + (userMessage.length > 50 ? '...' : '')
      });
      
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ OpenAI API Error:', errorData);
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;
      
      console.log('✅ OpenAI Response received:', {
        length: content?.length || 0,
        preview: content?.substring(0, 100) + '...',
        model: data.model,
        usage: data.usage
      });
      
      return {
        content: content || this.generateFallbackResponse(userMessage),
        usage: data.usage,
        model: data.model
      };

    } catch (error) {
      console.error('❌ Advanced AI Service Error:', error);
      
      // Fallback intelligent selon le type de question
      const fallbackContent = this.generateFallbackResponse(userMessage);
      console.log('🔄 Using fallback response, length:', fallbackContent.length);
      
      return {
        content: fallbackContent,
        model: 'fallback'
      };
    }
  }

  /**
   * Génère une réponse fallback intelligente selon le type de question
   */
  private generateFallbackResponse(question: string): string {
    const lowerQuestion = question.toLowerCase();
    
    console.log('🔄 Generating fallback for question:', {
      original: question,
      lower: lowerQuestion,
      keywords: lowerQuestion.match(/\b(nutrition|entraînement|poids|musculation|perte|coaching|sommeil|récupération|motivation|débutant|programme|plan|conseil)\b/g) || []
    });

    // Détection du type de question pour réponse pertinente
    if (lowerQuestion.includes('nutrition') || lowerQuestion.includes('aliment') || lowerQuestion.includes('manger') || lowerQuestion.includes('régime')) {
      return `Conseils nutritionnels pour "${question}" :

**Nutrition personnalisée :**
- Protéines : 1.6-2.2g par kg de poids corporel
- Glucides complexes : flocons d'avoine, riz complet, patates douces
- Lipides sains : avocat, noix, huile d'olive
- Hydratation : 2-3L d'eau par jour

**Timing optimal :**
- Repas 2-3h avant l'entraînement
- Collation protéinée 30-60min après l'entraînement
- Éviter les sucres rapides en soirée

Pour un plan nutritionnel sur-mesure basé sur votre objectif spécifique dans "${question}", créez votre compte FitMind AI !`;
    }

    if (lowerQuestion.includes('entraînement') || lowerQuestion.includes('musculation') || lowerQuestion.includes('programme') || lowerQuestion.includes('exercice')) {
      return `Programme d'entraînement pour "${question}" :

**Structure d'entraînement équilibrée :**
- Lundi : Pectoraux + Triceps (pompes, développé couché)
- Mercredi : Dos + Biceps (tractions, rowing)
- Vendredi : Jambes + Épaules (squats, développé militaire)

**Paramètres :**
- 3-4 séries de 8-12 répétitions
- Repos de 60-90 secondes entre séries
- Progression progressive sur 4-6 semaines

**Pour "${question}" spécifiquement :**
Adaptez l'intensité selon votre niveau et concentrez-vous sur la forme parfaite des mouvements.

Pour un programme complet et personnalisé, essayez notre IA coaching !`;
    }

    if (lowerQuestion.includes('poids') || lowerQuestion.includes('perdre') || lowerQuestion.includes('mincir') || lowerQuestion.includes('gras')) {
      return `Stratégie de perte de poids pour "${question}" :

**Approche scientifique :**
- Déficit calorique modéré : 300-500 calories par jour
- Focus protéines maigres : poulet, poisson, légumineuses
- Activité cardio : 3-4 sessions par semaine (30-45 min)
- Force training : 2-3 sessions pour préserver la masse musculaire

**Pour votre objectif "${question}" :**
- Suivi hebdomadaire du poids (matin à jeun)
- Photos de progression toutes les 2 semaines
- Ajustement selon les résultats obtenus

**Nutrition ciblée :**
- Réduire sucres et aliments transformés
- Augmenter fibres et légumes
- Hydratation optimale

Pour un plan de perte de poids personnalisé selon "${question}", inscrivez-vous sur FitMind AI !`;
    }

    if (lowerQuestion.includes('sommeil') || lowerQuestion.includes('récupération') || lowerQuestion.includes('repos') || lowerQuestion.includes('fatigue')) {
      return `Optimisation de la récupération pour "${question}" :

**Sommeil de qualité :**
- 7-9 heures par nuit, horaires réguliers
- Chambre fraîche (18-20°C), sombre et silencieuse
- Pas d'écrans 1h avant de dormir
- Éviter caféine après 14h

**Récupération active :**
- Étirements légers post-entraînement
- Marche ou yoga les jours de repos
- Massage ou rouleau de mousse 2-3x par semaine

**Pour votre besoin "${question}" :**
- Si fatigue persistante : réduire intensité 2-3 jours
- Si difficulté de sommeil : routine de relaxation avant coucher
- Si courbatures : bain chaud + magnésium

Pour un plan de récupération personnalisé selon "${question}", essayez FitMind AI !`;
    }

    if (lowerQuestion.includes('motivation') || lowerQuestion.includes('coaching') || lowerQuestion.includes('mental') || lowerQuestion.includes('abandon')) {
      return `Stratégie motivationnelle pour "${question}" :

**Psychologie de la motivation :**
- Fixer des objectifs SMART (Spécifiques, Mesurables, Atteignables, Réalistes, Temporels)
- Célébrer les petites victoires chaque semaine
- Trouver un partenaire d'entraînement pour la responsabilité
- Visualiser vos objectifs quotidiennement

**Pour "${question}" spécifiquement :**
- Journal de progression pour voir les améliorations
- Récompenses non alimentaires pour les objectifs atteints
- Phrase motivationnelle personnelle à répéter chaque matin

**Gestion des obstacles :**
- Identifier vos déclencheurs de procrastination
- Plan B pour les jours difficiles
- Se rappeler pourquoi vous avez commencé

Pour un coaching motivationnel personnalisé selon "${question}", créez votre compte FitMind AI !`;
    }

    if (lowerQuestion.includes('débutant') || lowerQuestion.includes('commencer') || lowerQuestion.includes('début')) {
      return `Guide parfait pour débutant - "${question}" :

**Semaine 1-2 : Fondamentaux**
- 3 séances par semaine, 30 minutes maximum
- Focus sur la forme des exercices
- Poids corporel uniquement (pas de charges)

**Exercices de base :**
- Pompes (genoux au sol si besoin)
- Squats poids corporel
- Planche (commencer 20 secondes)
- Fentes alternées
- Mountain climbers

**Progression sécurisée pour "${question}" :**
- Augmenter durée avant intensité
- Ajouter des poids quand les mouvements sont maîtrisés
- Écouter son corps, aucune douleur n'est normale

**Nutrition débutant :**
- Ajouter une portion de protéines par jour
- Boire 2L d'eau quotidiennement
- Un fruit par jour en plus

Pour un programme complet adapté aux débutants selon "${question}", commencez gratuitement avec FitMind AI !`;
    }

    // Réponse générique mais personnalisée selon la question
    return `J'ai bien compris votre question : "${question}"

**Conseils personnalisés pour votre objectif :**

En analysant votre demande, je vous recommande :

**Approche progressive :**
- Commencer par les bases et évoluer graduellement
- Régularité > Intensité : 3-4 séances par semaine minimum
- Suivi des progrès pour ajuster la stratégie

**Nutrition adaptée :**
- Protéines suffisantes pour vos objectifs
- Hydratation optimale (2-3L/jour)
- Timing des repas autour des entraînements

**Pour une réponse ultra-personnalisée à "${question}" :**
Notre IA coaching avancée peut créer :
- Programmes sur-mesure selon vos caractéristiques
- Plans nutritionnels détaillés
- Stratégies de motivation personnalisées
- Suivi et ajustements en temps réel

Commencez gratuitement avec FitMind AI pour une expérience complète adaptée à "${question}" !`;
  }

  /**
   * Vérifie la disponibilité du service
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/models`, {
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
   * Obtient des statistiques d'utilisation
   */
  getUsageStats(): { totalTokens: number; requestsCount: number; averageTokensPerRequest: number } {
    // Simulé - à implémenter avec localStorage ou backend
    return {
      totalTokens: 0,
      requestsCount: 0,
      averageTokensPerRequest: 0
    };
  }
}

// Export singleton
export const advancedAI = new AdvancedAIService();
