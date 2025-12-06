'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

// Advanced NLP-like response system with context awareness
const fitnessKnowledgeBase = {
  // Diet and weight loss - Multiple varied responses
  diet: [
    {
      keywords: ['régime', 'regime', 'diète', 'diet'],
      responses: [
        "🥗 **Plan Régime Personnalisé**\n\nVoici un régime efficace en 4 phases :\n\n**Phase 1 (Semaine 1-2) - Détox** :\n- Éliminez sucres raffinés et aliments transformés\n- Privilégiez légumes verts et protéines maigres\n- Hydratation : 3L d'eau/jour\n\n**Phase 2 (Semaine 3-4) - Déficit** :\n- Réduisez de 500 kcal/jour\n- Ratio : 40% protéines, 35% glucides, 25% lipides\n\n**Phase 3 (Semaine 5-8) - Optimisation** :\n- Jeûne intermittent 16:8\n- Cardio à jeun le matin\n\n**Phase 4 - Maintenance** :\n- Réintroduction progressive\n- Suivi hebdomadaire\n\nQuel est votre poids actuel et objectif ?",
        "🎯 **Stratégie Régime Intelligente**\n\nPour un régime réussi, voici ma méthode :\n\n**1. Calcul de vos besoins** :\n- BMR (métabolisme de base) × facteur d'activité\n- Déficit recommandé : 20-25%\n\n**2. Plan alimentaire** :\n• Petit-déjeuner : Protéines + fibres (œufs, avocat, pain complet)\n• Déjeuner : Protéines + légumes + glucides complexes\n• Dîner : Protéines légères + légumes\n• Collations : Fruits, noix, yaourt grec\n\n**3. Aliments à privilégier** :\n✅ Poulet, poisson, œufs\n✅ Légumes verts, brocoli, épinards\n✅ Riz complet, patate douce\n✅ Avocat, huile d'olive\n\n**4. À éviter** :\n❌ Sodas, jus industriels\n❌ Pâtisseries, bonbons\n❌ Plats préparés\n❌ Alcool\n\nVoulez-vous que je calcule vos macros exactes ?",
      ]
    }
  ],

  weightLoss: [
    {
      keywords: ['perdre', 'poids', 'kilos', 'maigrir', 'mincir', 'maximum', 'kilo', 'kg', 'graisse'],
      responses: [
        "🔥 **Programme Perte de Poids Intensive**\n\nPour perdre le maximum de kilos sainement :\n\n**Objectif réaliste** : 0.5-1 kg/semaine (soit 4-8 kg/mois)\n\n**Plan d'action en 3 axes** :\n\n**① NUTRITION (70% des résultats)** :\n- Déficit calorique : -500 à -750 kcal/jour\n- Protéines : 2g par kg de poids corporel\n- Réduire glucides simples de 50%\n- Légumes à chaque repas\n- Pas de calories liquides\n\n**② EXERCICE (20% des résultats)** :\n- HIIT 3x/semaine (25 min)\n- Musculation 3x/semaine (préserve la masse musculaire)\n- 10 000 pas quotidiens\n- Cardio à jeun optionnel\n\n**③ LIFESTYLE (10% des résultats)** :\n- Sommeil 7-8h\n- Gestion du stress\n- Hydratation 3L/jour\n\nCombien de kilos voulez-vous perdre et en combien de temps ?",
        "⚡ **Stratégie Perte de Poids Rapide**\n\n**Semaine Type pour Résultats Maximum** :\n\n**LUNDI** : HIIT 25min + musculation upper body\n**MARDI** : Cardio modéré 40min (marche rapide)\n**MERCREDI** : Repos actif (étirements, yoga)\n**JEUDI** : HIIT 25min + musculation lower body\n**VENDREDI** : Cardio 40min (vélo, natation)\n**SAMEDI** : Full body circuit training\n**DIMANCHE** : Repos complet\n\n**Menu type quotidien (1500-1800 kcal)** :\n\n🌅 **Matin** : Omelette 3 blancs + 1 jaune, épinards, pain complet\n🌞 **Midi** : Poulet grillé 150g, riz brun 100g, légumes verts\n🌙 **Soir** : Poisson blanc 200g, salade, avocat\n🍎 **Snacks** : Yaourt grec 0%, amandes 20g, fruits\n\n**Résultats attendus** :\n- Semaine 1-2 : -2 à 3 kg (eau + graisse)\n- Semaine 3-8 : -0.5 à 1 kg/semaine\n- Total mois 1 : -4 à 6 kg\n\nQuel est votre niveau d'activité actuel ?",
        "💪 **Plan Brûle-Graisses Scientifique**\n\n**Les 5 Clés pour Perdre un Maximum** :\n\n**1️⃣ Déficit Calorique Contrôlé**\n- Calculez votre maintenance (TDEE)\n- Retirez 500-700 kcal\n- Jamais en dessous de 1200 kcal (femmes) / 1500 kcal (hommes)\n\n**2️⃣ Protéines Élevées**\n- 2-2.5g par kg de poids\n- À chaque repas\n- Préserve le muscle pendant le déficit\n\n**3️⃣ Entraînement Optimal**\n- Musculation > Cardio pour la perte de graisse\n- HIIT : 20-25 min max\n- Créer un \"afterburn effect\"\n\n**4️⃣ Timing Alimentaire**\n- Jeûne intermittent 16:8\n- Plus de calories le matin et midi\n- Dîner léger avant 20h\n\n**5️⃣ Sommeil & Récupération**\n- Cortisol élevé = stockage de graisse\n- 7-8h de sommeil = hormones optimales\n- Gestion du stress essentielle\n\nVoulez-vous un plan personnalisé selon votre profil ?"
      ]
    }
  ],

  muscle: [
    {
      keywords: ['muscle', 'musculation', 'prise de masse', 'hypertrophie', 'force', 'biceps', 'pectoraux', 'jambes'],
      responses: [
        "💪 **Programme Hypertrophie Avancé**\n\n**Split PPL (Push/Pull/Legs)** :\n\n**PUSH (Lundi/Jeudi)** :\n- Développé couché : 4×8-10\n- Développé incliné haltères : 3×10-12\n- Dips : 3×max\n- Élévations latérales : 4×12-15\n- Triceps poulie : 3×12\n\n**PULL (Mardi/Vendredi)** :\n- Tractions : 4×max\n- Rowing barre : 4×8-10\n- Tirage vertical : 3×10-12\n- Face pulls : 3×15\n- Curl biceps : 3×12\n\n**LEGS (Mercredi/Samedi)** :\n- Squats : 4×8-10\n- Presse cuisses : 3×12\n- Fentes : 3×10/jambe\n- Leg curl : 3×12\n- Mollets : 4×15\n\n**Nutrition Masse** :\n- Surplus : +300-500 kcal\n- Protéines : 2g/kg\n- Glucides : 4-5g/kg\n\nQuel groupe musculaire voulez-vous développer en priorité ?",
        "🏋️ **Programme Full Body 3x/Semaine**\n\n**Idéal pour débutants/intermédiaires** :\n\n**SÉANCE A** :\n1. Squats 4×8\n2. Développé couché 4×8\n3. Rowing barre 4×8\n4. Développé épaules 3×10\n5. Curl biceps 3×12\n6. Gainage 3×45s\n\n**SÉANCE B** :\n1. Soulevé de terre 4×6\n2. Développé incliné 4×8\n3. Tractions 4×max\n4. Fentes 3×10/jambe\n5. Triceps 3×12\n6. Crunchs 3×20\n\n**Semaine type** :\n- Lundi : Séance A\n- Mercredi : Séance B\n- Vendredi : Séance A\n- Semaine suivante : B/A/B\n\n**Progression** :\n- Ajoutez 2.5kg quand vous réussissez toutes les reps\n- Notez tout dans un carnet\n\nÀ quel niveau êtes-vous ?"
      ]
    }
  ],

  nutrition: [
    {
      keywords: ['nutrition', 'manger', 'alimentation', 'protéine', 'glucide', 'lipide', 'calorie', 'macro'],
      responses: [
        "🥗 **Guide Nutrition Complet**\n\n**Vos Macronutriments Optimaux** :\n\n**PROTÉINES (30-35%)** :\n- 1.6-2.2g par kg de poids corporel\n- Sources : poulet, poisson, œufs, whey, légumineuses\n- Timing : répartir sur 4-5 repas\n\n**GLUCIDES (40-45%)** :\n- Complexes : riz complet, patate douce, avoine, quinoa\n- Timing : autour de l'entraînement\n- Fibres : 25-30g/jour\n\n**LIPIDES (25-30%)** :\n- Essentiels : oméga-3, oméga-6\n- Sources : avocat, huile d'olive, noix, poisson gras\n- Éviter : graisses trans, friture\n\n**MICRO-NUTRITION** :\n- Vitamine D : 1000-2000 UI/jour\n- Zinc, magnésium : pour récupération\n- Multivitamines si besoin\n\n**HYDRATATION** :\n- 30-40ml par kg de poids\n- +500ml par heure d'entraînement\n\nQuel est votre objectif : prise de masse ou sèche ?"
      ]
    }
  ],

  workout: [
    {
      keywords: ['exercice', 'entraînement', 'workout', 'séance', 'sport', 'training', 'hiit', 'cardio'],
      responses: [
        "🏃 **Séance HIIT Brûle-Graisses**\n\n**Échauffement (5 min)** :\n- Jumping jacks 1 min\n- Montées de genoux 1 min\n- Squats poids du corps 1 min\n- Mobilité épaules 2 min\n\n**Circuit HIIT (20 min)** :\n*4 rounds - 40s travail / 20s repos*\n\n1. Burpees\n2. Mountain climbers\n3. Squats sautés\n4. Pompes\n5. Fentes sautées alternées\n6. Planche dynamique\n\n**Retour au calme (5 min)** :\n- Marche sur place 2 min\n- Étirements des principaux muscles\n\n**Résultats attendus** :\n- 400-600 kcal brûlées\n- Métabolisme boosté pendant 24-48h\n- Amélioration cardio en 2 semaines\n\nÀ quelle fréquence voulez-vous vous entraîner ?",
        "🎯 **Programme Semaine Complète**\n\n**LUNDI - Force Haut du Corps** :\n- Développé couché 5×5\n- Rowing 4×8\n- Développé militaire 4×8\n- Dips 3×max\n- Curl/Triceps 3×12\n\n**MARDI - Cardio & Abdos** :\n- Course 30 min (zones 2-3)\n- Circuit abdos 15 min\n\n**MERCREDI - Jambes & Fessiers** :\n- Squats 5×5\n- Presse 4×10\n- Fentes marchées 3×12\n- Hip thrust 4×12\n- Mollets 4×15\n\n**JEUDI - Récupération Active** :\n- Yoga/Étirements 30 min\n- Marche 45 min\n\n**VENDREDI - HIIT + Full Body** :\n- Circuit training 25 min\n- Exercices composés\n\n**SAMEDI - Cardio Long** :\n- Vélo/Natation 45-60 min\n\n**DIMANCHE - Repos Total**\n\nCe programme vous convient ?"
      ]
    }
  ],

  recovery: [
    {
      keywords: ['récupération', 'repos', 'sommeil', 'fatigue', 'courbature', 'douleur', 'blessure'],
      responses: [
        "😴 **Protocole Récupération Optimal**\n\n**SOMMEIL (Priorité #1)** :\n- 7-9h par nuit\n- Chambre : 18-20°C, obscurité totale\n- Pas d'écrans 1h avant\n- Routine régulière (même heure)\n\n**NUTRITION RÉCUPÉRATION** :\n- Post-workout : 30g protéines + glucides rapides (dans les 30 min)\n- Avant dormir : caséine ou fromage blanc\n- Anti-inflammatoires naturels : curcuma, gingembre, oméga-3\n\n**TECHNIQUES ACTIVES** :\n- Foam roller : 10 min/jour\n- Étirements : après l'entraînement\n- Bains froids/chauds alternés\n- Massage : 1x/semaine si possible\n\n**GESTION DU STRESS** :\n- Méditation 10 min/jour\n- Respiration profonde\n- Marche nature\n\n**SIGNES DE SURENTRAÎNEMENT** :\n⚠️ Fatigue persistante\n⚠️ Insomnie\n⚠️ Performances en baisse\n⚠️ Irritabilité\n\nAvez-vous des douleurs spécifiques ?"
      ]
    }
  ],

  motivation: [
    {
      keywords: ['motivation', 'abandonner', 'difficile', 'courage', 'décourager', 'pas envie', 'flemme'],
      responses: [
        "💫 **Retrouvez Votre Motivation !**\n\n*\"Le succès, c'est tomber sept fois et se relever huit.\"*\n\n**Stratégies Anti-Démotivation** :\n\n**1. Visualisation** 🎯\n- Imaginez votre transformation\n- Photo \"avant\" visible\n- Vision board de vos objectifs\n\n**2. Petites Victoires** ✅\n- Objectifs hebdomadaires réalistes\n- Célébrez chaque progrès\n- Notez vos réussites\n\n**3. Environnement** 🏠\n- Préparez vos affaires la veille\n- Trouvez un partenaire d'entraînement\n- Communauté de soutien\n\n**4. Routine Non-Négociable** ⏰\n- Même heure chaque jour\n- Pas de négociation mentale\n- \"Just start\" - commencez 5 min\n\n**5. Rappel du \"Pourquoi\"** ❤️\n- Santé, confiance, énergie\n- Pour vous et vos proches\n- Fierté personnelle\n\n*\"Vous n'avez pas besoin de motivation, vous avez besoin de discipline. La motivation vient APRÈS avoir commencé.\"*\n\nQu'est-ce qui vous a fait commencer ce parcours ?"
      ]
    }
  ],

  program: [
    {
      keywords: ['programme', 'plan', 'planifier', 'personnalisé', 'sur mesure', 'créer'],
      responses: [
        "📋 **Création de Votre Programme Sur Mesure**\n\nPour créer le programme parfait pour vous, répondez à ces questions :\n\n**1. OBJECTIF PRINCIPAL** :\n🔥 Perte de poids\n💪 Prise de masse musculaire\n🏃 Amélioration cardio/endurance\n⚖️ Recomposition corporelle\n🎯 Tonification générale\n\n**2. NIVEAU ACTUEL** :\n🌱 Débutant (0-6 mois d'expérience)\n📈 Intermédiaire (6 mois - 2 ans)\n🏆 Avancé (2+ ans)\n\n**3. DISPONIBILITÉ** :\n⏰ Combien de jours par semaine ?\n⏱️ Combien de temps par séance ?\n\n**4. ÉQUIPEMENT** :\n🏋️ Salle de sport complète\n🏠 À domicile (haltères, élastiques)\n🌳 Extérieur / Poids du corps\n\n**5. CONTRAINTES** :\n❌ Blessures ou limitations ?\n⚠️ Zones à éviter ?\n\nDites-moi tout et je crée votre programme personnalisé !"
      ]
    }
  ],

  supplements: [
    {
      keywords: ['complément', 'supplément', 'whey', 'créatine', 'bcaa', 'protéine poudre'],
      responses: [
        "💊 **Guide Compléments Essentiels**\n\n**TIER 1 - Indispensables** :\n\n**Whey Protéine** ⭐⭐⭐⭐⭐\n- 20-30g post-entraînement\n- Pratique et efficace\n- Isolat si intolérant lactose\n\n**Créatine Monohydrate** ⭐⭐⭐⭐⭐\n- 5g/jour, tous les jours\n- +Force, +masse musculaire\n- Très sûr, très étudié\n\n**TIER 2 - Utiles** :\n\n**Oméga-3** ⭐⭐⭐⭐\n- 2-3g EPA+DHA/jour\n- Anti-inflammatoire, santé globale\n\n**Vitamine D** ⭐⭐⭐⭐\n- 2000-4000 UI/jour\n- Surtout en hiver\n\n**Magnésium** ⭐⭐⭐⭐\n- 300-400mg avant dormir\n- Récupération, sommeil\n\n**TIER 3 - Optionnels** :\n- Caféine pré-workout\n- BCAAs (si jeûne intermittent)\n- Beta-alanine (endurance)\n\n**À ÉVITER** :\n❌ Fat burners miracles\n❌ Boosters de testostérone\n❌ Produits non certifiés\n\nQuel complément vous intéresse ?"
      ]
    }
  ]
};

// Context tracking for conversation
interface ConversationContext {
  lastTopic: string;
  userGoal: string | null;
  questionCount: number;
  mentionedTopics: string[];
}

// Advanced response generator with context
const generateSmartResponse = (message: string, context: ConversationContext): { response: string; newContext: ConversationContext } => {
  const lowerMsg = message.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Update context
  const newContext = { ...context, questionCount: context.questionCount + 1 };

  // Greetings with varied responses
  if (lowerMsg.match(/^(bonjour|salut|hello|hi|hey|coucou|bonsoir)/)) {
    const greetings = [
      "👋 Bonjour et bienvenue ! Je suis votre coach FitMind AI.\n\nJe suis spécialisé dans :\n• 🔥 Perte de poids & régimes\n• 💪 Musculation & prise de masse\n• 🥗 Nutrition & plans alimentaires\n• 🏃 Programmes d'entraînement\n• 😴 Récupération & bien-être\n\nQuel est votre objectif principal ?",
      "Salut ! 💪 Ravi de vous rencontrer !\n\nJe suis votre coach personnel IA, prêt à transformer votre fitness.\n\nDites-moi : qu'est-ce qui vous amène aujourd'hui ?\n- Perdre du poids ?\n- Prendre du muscle ?\n- Améliorer votre forme générale ?\n\nJe suis là pour vous guider !",
    ];
    return { response: greetings[context.questionCount % greetings.length], newContext };
  }

  // Search through knowledge base
  for (const category of Object.values(fitnessKnowledgeBase)) {
    for (const item of category) {
      for (const keyword of item.keywords) {
        if (lowerMsg.includes(keyword.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))) {
          // Track topic
          newContext.lastTopic = keyword;
          if (!newContext.mentionedTopics.includes(keyword)) {
            newContext.mentionedTopics.push(keyword);
          }

          // Select varied response based on question count to avoid repetition
          const responseIndex = context.questionCount % item.responses.length;
          return { response: item.responses[responseIndex], newContext };
        }
      }
    }
  }

  // Specific handling for common French queries
  if (lowerMsg.includes('comment') || lowerMsg.includes('quoi') || lowerMsg.includes('quel')) {
    if (lowerMsg.includes('commenc')) {
      return {
        response: "🚀 **Pour Bien Commencer**\n\n**Étape 1 : Définir votre objectif**\n- Perte de poids ?\n- Prise de muscle ?\n- Remise en forme générale ?\n\n**Étape 2 : Évaluer votre niveau**\n- Débutant, intermédiaire ou avancé ?\n\n**Étape 3 : Planifier**\n- Combien de jours/semaine disponibles ?\n- Équipement : salle ou maison ?\n\nDites-moi votre objectif et je crée votre plan personnalisé ! 🎯",
        newContext
      };
    }
  }

  // Follow-up based on last topic
  if (context.lastTopic && lowerMsg.length < 20) {
    return {
      response: `Je vois que vous vous intéressez à "${context.lastTopic}". \n\nPour vous donner des conseils plus précis, pourriez-vous me dire :\n1. Votre niveau actuel (débutant/intermédiaire/avancé) ?\n2. Votre objectif spécifique ?\n3. Vos contraintes (temps, équipement) ?\n\nPlus vous me donnez de détails, meilleurs seront mes conseils ! 💪`,
      newContext
    };
  }

  // Help response
  if (lowerMsg.includes('aide') || lowerMsg.includes('help')) {
    return {
      response: "🤖 **Je suis FitMind AI, votre expert fitness !**\n\nVoici ce que je peux faire pour vous :\n\n**Questions que vous pouvez me poser** :\n• \"Comment perdre 10 kilos rapidement ?\"\n• \"Donne-moi un programme musculation\"\n• \"Quel régime pour sécher ?\"\n• \"Comment prendre de la masse ?\"\n• \"Conseils nutrition pour sportif\"\n• \"Programme HIIT pour débutant\"\n• \"Quels compléments prendre ?\"\n\nEssayez une de ces questions ou posez la vôtre ! 🎯",
      newContext
    };
  }

  // Intelligent fallback
  return {
    response: `🤔 Intéressante question ! Pour vous répondre au mieux, précisez votre demande :\n\n**Si vous voulez perdre du poids** :\n→ \"Comment faire un régime efficace ?\"\n→ \"Programme pour perdre des kilos\"\n\n**Si vous voulez prendre du muscle** :\n→ \"Programme musculation débutant\"\n→ \"Comment prendre de la masse ?\"\n\n**Si vous voulez des conseils nutrition** :\n→ \"Plan alimentaire sportif\"\n→ \"Que manger avant/après l'entraînement ?\"\n\nDites-moi précisément ce que vous recherchez ! 💪`,
    newContext
  };
};

// Message type
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Smart ChatBot Component
function SmartChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "👋 Bienvenue chez FitMind AI !\n\nJe suis votre coach personnel intelligent. Posez-moi n'importe quelle question sur :\n\n• 🔥 **Perte de poids** - régimes, exercices brûle-graisses\n• 💪 **Musculation** - programmes, techniques\n• 🥗 **Nutrition** - plans alimentaires, macros\n• 🏃 **Entraînement** - HIIT, cardio, séances\n• 😴 **Récupération** - repos, sommeil\n\n**Essayez** : \"Comment perdre 10 kilos ?\" ou \"Programme musculation\"",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [context, setContext] = useState<ConversationContext>({
    lastTopic: '',
    userGoal: null,
    questionCount: 0,
    mentionedTopics: []
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    // Simulate AI processing with variable delay
    const processingTime = 600 + Math.random() * 800;

    setTimeout(() => {
      const { response, newContext } = generateSmartResponse(currentInput, context);
      setContext(newContext);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, processingTime);
  };

  const quickQuestions = [
    "Comment perdre du poids rapidement ?",
    "Programme musculation complet",
    "Quel régime suivre ?",
    "Créer mon programme personnalisé"
  ];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
      borderRadius: '20px',
      overflow: 'hidden'
    }}>
      {/* Messages Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {messages.map((msg, index) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              animation: `fadeSlide 0.4s ease-out ${index * 0.05}s both`
            }}
          >
            {msg.role === 'assistant' && (
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #ff6b35, #f72585)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '12px',
                flexShrink: 0,
                fontSize: '16px'
              }}>🤖</div>
            )}
            <div style={{
              maxWidth: '75%',
              padding: '16px 20px',
              borderRadius: msg.role === 'user'
                ? '20px 20px 4px 20px'
                : '20px 20px 20px 4px',
              background: msg.role === 'user'
                ? 'linear-gradient(135deg, #ff6b35, #f72585)'
                : 'rgba(255,255,255,0.1)',
              color: 'white',
              whiteSpace: 'pre-wrap',
              lineHeight: '1.6',
              boxShadow: msg.role === 'user'
                ? '0 4px 20px rgba(255,107,53,0.3)'
                : '0 4px 20px rgba(0,0,0,0.2)',
              backdropFilter: 'blur(10px)'
            }}>
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff6b35, #f72585)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px'
            }}>🤖</div>
            <div style={{
              display: 'flex',
              gap: '6px',
              padding: '16px 20px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '20px 20px 20px 4px',
              backdropFilter: 'blur(10px)'
            }}>
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#ff6b35',
                    animation: `typingBounce 1.4s ease-in-out ${i * 0.2}s infinite`
                  }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      <div style={{
        padding: '12px 24px',
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(0,0,0,0.2)'
      }}>
        {quickQuestions.map((q, i) => (
          <button
            key={i}
            onClick={() => setInput(q)}
            style={{
              padding: '10px 16px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '25px',
              color: 'white',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(5px)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'rgba(255,107,53,0.3)';
              e.currentTarget.style.borderColor = 'rgba(255,107,53,0.5)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} style={{
        display: 'flex',
        gap: '14px',
        padding: '20px 24px',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(0,0,0,0.3)'
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Posez votre question fitness..."
          style={{
            flex: 1,
            padding: '16px 22px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '16px',
            color: 'white',
            fontSize: '15px',
            outline: 'none',
            transition: 'all 0.3s ease'
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,107,53,0.5)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
          }}
        />
        <button
          type="submit"
          disabled={!input.trim()}
          style={{
            padding: '16px 28px',
            background: input.trim()
              ? 'linear-gradient(135deg, #ff6b35, #f72585)'
              : 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '16px',
            color: 'white',
            fontWeight: 'bold',
            cursor: input.trim() ? 'pointer' : 'not-allowed',
            transition: 'all 0.3s ease',
            boxShadow: input.trim()
              ? '0 6px 20px rgba(255,107,53,0.35)'
              : 'none',
            transform: 'scale(1)'
          }}
          onMouseOver={(e) => {
            if (input.trim()) {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(255,107,53,0.45)';
            }
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            if (input.trim()) {
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(255,107,53,0.35)';
            }
          }}
        >
          Envoyer →
        </button>
      </form>
    </div>
  );
}

export default function DemoPage() {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 50%, #0f0f2f 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden'
    }}>
      {/* Advanced CSS Animations */}
      <style jsx global>{`
        @keyframes fadeSlide {
          from { 
            opacity: 0; 
            transform: translateY(15px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-8px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-10px) rotate(2deg); }
          50% { transform: translateY(-5px) rotate(0deg); }
          75% { transform: translateY(-15px) rotate(-2deg); }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1); 
            box-shadow: 0 0 0 0 rgba(255,107,53,0.4);
          }
          50% { 
            transform: scale(1.05); 
            box-shadow: 0 0 0 15px rgba(255,107,53,0);
          }
        }
        
        @keyframes slideInLeft {
          from { 
            opacity: 0; 
            transform: translateX(-50px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(0); 
          }
        }
        
        @keyframes slideInRight {
          from { 
            opacity: 0; 
            transform: translateX(50px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(0); 
          }
        }
        
        @keyframes scaleIn {
          from { 
            opacity: 0; 
            transform: scale(0.9); 
          }
          to { 
            opacity: 1; 
            transform: scale(1); 
          }
        }
        
        @keyframes glow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(255,107,53,0.2), 
                        0 0 40px rgba(247,37,133,0.1);
          }
          50% { 
            box-shadow: 0 0 30px rgba(255,107,53,0.4), 
                        0 0 60px rgba(247,37,133,0.2);
          }
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(255,107,53,0.5) rgba(0,0,0,0.3);
        }
        *::-webkit-scrollbar { width: 8px; }
        *::-webkit-scrollbar-track { background: rgba(0,0,0,0.3); }
        *::-webkit-scrollbar-thumb { 
          background: linear-gradient(135deg, #ff6b35, #f72585);
          border-radius: 4px; 
        }
      `}</style>

      {/* Animated Background Elements */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {/* Floating orbs with parallax */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,53,0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'float 8s ease-in-out infinite',
          transform: `translateY(${scrollY * 0.1}px)`
        }} />
        <div style={{
          position: 'absolute',
          top: '60%',
          right: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(247,37,133,0.1) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'float 10s ease-in-out infinite reverse',
          transform: `translateY(${scrollY * -0.15}px)`
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          left: '30%',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,188,212,0.1) 0%, transparent 70%)',
          filter: 'blur(30px)',
          animation: 'float 12s ease-in-out infinite',
          transform: `translateY(${scrollY * 0.08}px)`
        }} />
      </div>

      {/* Header */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: `rgba(10,10,26,${Math.min(scrollY / 100, 0.95)})`,
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        padding: '18px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.3s ease'
      }}>
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          color: 'rgba(255,255,255,0.8)',
          textDecoration: 'none',
          transition: 'all 0.3s ease',
          fontSize: '15px'
        }}>
          <span style={{ fontSize: '20px' }}>←</span>
          Retour à l'accueil
        </Link>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          animation: 'pulse 3s ease-in-out infinite'
        }}>
          <span style={{
            fontSize: '24px',
            animation: 'float 3s ease-in-out infinite'
          }}>✨</span>
          <span style={{
            fontWeight: 'bold',
            fontSize: '18px',
            background: 'linear-gradient(135deg, #fff, #ff6b35)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>FitMind AI - Coach Intelligent</span>
        </div>
      </header>

      {/* Hero Section with Advanced Animation */}
      <section style={{
        paddingTop: '140px',
        paddingBottom: '50px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          animation: mounted ? 'scaleIn 0.8s ease-out' : 'none'
        }}>
          <h1 style={{
            fontSize: '56px',
            fontWeight: 'bold',
            marginBottom: '24px',
            lineHeight: '1.1'
          }}>
            Testez <span style={{
              background: 'linear-gradient(135deg, #ff6b35, #f72585, #ff6b35)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 3s ease-in-out infinite'
            }}>l'Intelligence</span>
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #00bcd4, #9c27b0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>de votre Coach</span>
          </h1>

          <p style={{
            fontSize: '20px',
            color: 'rgba(255,255,255,0.7)',
            maxWidth: '650px',
            margin: '0 auto',
            lineHeight: '1.7',
            animation: mounted ? 'fadeSlide 0.8s ease-out 0.2s both' : 'none'
          }}>
            Posez vos questions sur la nutrition, l'entraînement ou la perte de poids.
            Notre IA vous répond avec des conseils <strong style={{ color: '#ff6b35' }}>personnalisés et précis</strong>.
          </p>
        </div>
      </section>

      {/* Feature Cards with Stagger Animation */}
      <section style={{
        padding: '30px 40px',
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
          marginBottom: '50px'
        }}>
          {[
            { icon: '🧠', title: 'IA Contextuelle', desc: 'Comprend vos questions et s\'adapte', color: '#00bcd4', delay: 0 },
            { icon: '💡', title: 'Conseils Précis', desc: 'Réponses détaillées et personnalisées', color: '#f72585', delay: 0.1 },
            { icon: '📊', title: 'Plans Complets', desc: 'Programmes nutrition et entraînement', color: '#ff9800', delay: 0.2 }
          ].map((feature, i) => (
            <div
              key={i}
              style={{
                padding: '28px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.08)',
                animation: mounted ? `slideInRight 0.6s ease-out ${feature.delay}s both` : 'none',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = `0 20px 40px ${feature.color}25`;
                e.currentTarget.style.borderColor = `${feature.color}40`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                background: `linear-gradient(135deg, ${feature.color}30, ${feature.color}10)`,
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                marginBottom: '18px',
                border: `1px solid ${feature.color}30`
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '10px', fontWeight: '600' }}>{feature.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px', lineHeight: '1.5' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chat Section with Glow Animation */}
      <section style={{
        padding: '30px 40px 80px',
        maxWidth: '950px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.02)',
          borderRadius: '28px',
          border: '1px solid rgba(255,255,255,0.1)',
          overflow: 'hidden',
          boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
          height: '600px',
          animation: mounted ? 'scaleIn 0.8s ease-out 0.4s both, glow 4s ease-in-out infinite' : 'none'
        }}>
          <SmartChatBot />
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        textAlign: 'center',
        padding: '80px 40px',
        background: 'linear-gradient(180deg, transparent, rgba(255,107,53,0.05), transparent)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          animation: mounted ? 'fadeSlide 0.8s ease-out 0.6s both' : 'none'
        }}>
          <div style={{
            fontSize: '60px',
            marginBottom: '24px',
            animation: 'float 4s ease-in-out infinite'
          }}>⚡</div>
          <h2 style={{ fontSize: '42px', marginBottom: '20px', fontWeight: 'bold' }}>
            Prêt à <span style={{ color: '#ff6b35' }}>Transformer</span> Votre Vie ?
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.7)',
            marginBottom: '35px',
            maxWidth: '550px',
            margin: '0 auto 35px',
            fontSize: '18px',
            lineHeight: '1.6'
          }}>
            Créez votre compte et accédez à des programmes personnalisés,
            un suivi intelligent et une communauté motivante.
          </p>
          <div style={{ display: 'flex', gap: '18px', justifyContent: 'center' }}>
            <Link href="/register-unified" style={{
              padding: '18px 36px',
              background: 'linear-gradient(135deg, #ff6b35, #f72585)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '14px',
              fontWeight: 'bold',
              fontSize: '17px',
              boxShadow: '0 10px 35px rgba(255,107,53,0.35)',
              transition: 'all 0.3s ease',
              display: 'inline-block'
            }}>
              Commencer Gratuitement →
            </Link>
            <Link href="/" style={{
              padding: '18px 36px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '14px',
              fontWeight: 'bold',
              fontSize: '17px',
              transition: 'all 0.3s ease',
              display: 'inline-block'
            }}>
              En savoir plus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
