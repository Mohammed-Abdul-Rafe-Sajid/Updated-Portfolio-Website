import type { Publication, ResearchThemeGraph } from '../types/content';

export const publications: Publication[] = [
  {
    id: 'tracer',
    title: 'TRACER: A Dedicated Transparency, Reasoning Audit, and Compliance Evaluation Router for Trustworthy Transformer-Based AI Systems',
    authors: [
      'Mohammed Abdul Rafe Sajid',
      'Laksh Jain',
      'Abdul Raheem',
      'Akber Hussain',
      'Mubashir Shahwez',
      'Ramakrishna Kolikipogu',
    ],
    status: 'Published',
    venueStatus: 'IEEE 3rd International Conference on Advanced Computing Technologies (ICACT 2026)',
    researchArea: 'Transparency & Accountability',
    statusFraming: 'Architectural proposal — modular accountability router (<0.5% parameter overhead)',
    researchQuestion:
      'How can transformer-based AI systems make their internal behaviour, confidence, policy compliance and outputs more transparent and auditable?',
    problemExplanation:
      'Existing transparency tools are architecturally uncoupled from the model — they observe outputs rather than participate in generation, limiting real-time accountability.',
    methodology:
      'Proposes a modular layer (TRACER) inserted between the final decoder block and output projection layer, integrating Attention Traceability Engine, Confidence Estimator, Policy Compliance Head, and Audit Log Generator.',
    keyResult:
      'Proposed a lightweight auditing architecture combining confidence estimation, attention traceability, policy-compliance checks and audit logging, with less than 0.5% additional parameter overhead.',
    interpretation:
      'Architectural co-location of generation and accountability mechanisms gives compliance modules access to internal activations that post-hoc methods cannot observe.',
    limitations: [
      'All claims are theoretical arguments for why the design is worth investigating on a transformer backbone.',
      'Attention rollout is an imperfect approximation of causal influence.',
    ],
    contribution:
      'Designed TRACER, an accountability framework for transformer-based AI systems integrating attention traceability, confidence estimation, policy-compliance checks and audit logging. The architecture introduces less than 0.5% additional parameters.',
    links: {
      paper: 'https://ieeexplore.ieee.org/document/11748812',
    },
    diagramType: 'tracer',
  },
  {
    id: 'llm-reasoning-string-rewriting',
    title: 'Evaluating LLM Reasoning on String Rewriting Puzzles: Prompting Strategies, Metrics, and Human-AI Comparison',
    authors: ['Mohammed Abdul Rafe Sajid', 'Abdul Raheem', 'U. Sairam'],
    status: 'Accepted',
    venueStatus: 'IEEE International Conference on AI and Security for Industrial IoT Systems (AI-SIIS 2026)',
    researchArea: 'Structured Reasoning & Evaluation',
    statusFraming: 'Empirical evaluation across 110 string-rewriting puzzles with human-AI comparison',
    researchQuestion:
      'How reliably do LLMs solve structured string-rewriting puzzles, where each transformation depends on the current state, and how do their prompting strategies compare with human solvers?',
    problemExplanation:
      'Binary accuracy cannot measure partial progress or distinguish failure modes in structured planning tasks, limiting the diagnostic value needed for human-AI collaborative systems.',
    methodology:
      'Evaluated prompting strategies including Constraint-Aware State Verification (CASV) on 110 string-rewriting puzzles and compared model performance against human solvers.',
    keyResult:
      'Evaluated 110 puzzles, identified state-tracking errors in 76.5% of failures, introduced Constraint-Aware State Verification (CASV), and proposed the composite metric m = P × VTR.',
    interpretation:
      'Prompt structure can improve local reasoning consistency, while humans and LLMs exhibit complementary strengths across state tracking and planning.',
    limitations: [
      'Evaluation focused on structured string-rewriting puzzles; broader task generalization requires further study.',
      'Human comparison sample is exploratory.',
    ],
    contribution:
      'Led the evaluation of LLM reasoning on 110 string-rewriting puzzles, identified state-tracking errors in 76.5% of failures, developed Constraint-Aware State Verification (CASV) prompting, and proposed the composite metric m = P × VTR.',
    links: {
      paper: 'https://drive.google.com/file/d/1yyxUi4rJ0PeowuNrPlZdWbf-DLHXy8sq/view?usp=sharing',
      code: 'https://github.com/Mohammed-Abdul-Rafe-Sajid/SED-PUZZLE-REASONING-BY-LLM-',
    },
    diagramType: 'generic',
  },
  {
    id: 'fairness-distribution-shift',
    title: 'Fairness Under Distribution Shift: An Empirical Cross-Model Analysis on Tabular Benchmarks',
    authors: [
      'Mukassir Ahmed Farooqui',
      'Mohammed Abdul Rafe Sajid',
      'Akber Hussain',
      'Abdul Raheem',
      'Swathi Sowmya Bavirithi',
      'Shaik Mohammed Shoaib',
    ],
    status: 'Accepted',
    venueStatus:
      'IEEE 1st International Conference on Next-Gen Computing: Converging Microelectronics and Mechatronics for Transformative Solutions (ICCMM-26, 2026) · Best Paper Award',
    researchArea: 'Fairness & Distribution Shift',
    statusFraming: 'Cross-model empirical study on tabular benchmarks · Best Paper Award, IEEE ICCMM-26 2026',
    researchQuestion:
      'How do demographic imbalance and distribution shift affect fairness across different model families, and can fairness deteriorate significantly even when predictive accuracy changes only slightly?',
    problemExplanation:
      'Fairness metrics are typically evaluated at a single point on a held-out test set, but deployed systems experience population and feature drift that static evaluation cannot predict.',
    methodology:
      'Cross-model fairness evaluation across three model families on tabular benchmarks, analysing how demographic imbalance and distribution shift affect model fairness.',
    keyResult:
      'Observed fairness degradation of up to 30 percentage points under demographic imbalance and distribution shift, demonstrating that stable predictive performance does not necessarily imply stable fairness. Received the Best Paper Award at IEEE ICCMM-26.',
    interpretation:
      'Predictive accuracy stability does not guarantee fairness stability across demographic imbalance and distribution shift.',
    limitations: [
      'Controlled shift scenarios may not capture all real-world deployment drift patterns.',
    ],
    contribution:
      'Contributed to cross-model fairness evaluation on tabular benchmarks, analysing how demographic imbalance and distribution shift affect model fairness, observing degradation of up to 30 percentage points across three model families (Best Paper Award, IEEE ICCMM-26 2026).',
    links: {
      paper: 'https://drive.google.com/file/d/19myxh-Ef-xSqyAW4Zp1DNt5hEDUdMlV1/view?usp=sharing',
      code: '',
    },
    diagramType: 'generic',
  },
  {
    id: 'clinical-action-authorization',
    title: 'When Should Clinical AI Be Allowed to Act? Clinical Action Authorization for Safety-Aware Clinical AI',
    authors: ['Mohammed Abdul Rafe Sajid', 'Saikat Gochhait'],
    status: 'Accepted',
    venueStatus: "2026 International Hybrid Conference on Decision Aid Sciences and Applications (DASA'26), IEEE",
    researchArea: 'Clinical AI & Safety',
    statusFraming: 'Proposed runtime authorization framework',
    researchQuestion:
      'When should a clinical AI system be permitted to take a particular action, and how can its decision be constrained by patient-specific safety evidence and action-specific risk?',
    problemExplanation:
      'Clinical AI predictions alone do not specify whether an automated or assisted action is safe to execute given case-level uncertainty and action-specific risk.',
    methodology:
      'Proposed Clinical Action Authorization, a runtime framework combining case-level safety evidence and action-specific risk to define auditable boundaries through a Clinical Safety Envelope.',
    keyResult:
      'Proposed a runtime authorization framework that combines case-level safety evidence with action-specific risk to establish auditable boundaries for clinical AI actions through a Clinical Safety Envelope.',
    contribution:
      'Proposed Clinical Action Authorization, a runtime framework combining case-level safety evidence and action-specific risk to define auditable boundaries for clinical AI actions through a Clinical Safety Envelope.',
    links: {
      paper: 'https://drive.google.com/file/d/17YOAynWIoEUrUExNF9ItpZH-nUjQNkQU/view?usp=sharing',
    },
    diagramType: 'generic',
  },
  {
    id: 'alzheimers-domain-mismatch',
    title: "Lightweight CNN Outperforms ImageNet-Pretrained ResNet18 for Multi-Class Alzheimer's Disease Classification: A Domain Mismatch Analysis",
    authors: ['Mohammed Abdul Rafe Sajid', 'Abdul Raheem', 'Mukassir Ahmed Farooqui', 'Akber Hussain', 'U. Sairam'],
    status: 'Published',
    venueStatus: '10th International Conference on Inventive Systems and Control (ICISC 2026), IEEE · pp. 1384–1391',
    researchArea: 'Computer Vision & Medical Imaging',
    statusFraming: 'Classification study on 6,400 brain MRI scans',
    researchQuestion:
      'Does ImageNet-pretrained transfer learning actually help with grayscale medical imaging, or can a lightweight domain-specific CNN outperform it?',
    problemExplanation:
      'Transfer learning is widely assumed to help in data-limited medical imaging settings, but its effectiveness on grayscale scans with a large domain gap from natural RGB images is under-examined.',
    methodology:
      "Compared lightweight CNNs and ResNet18 variants for multi-class Alzheimer's MRI classification across 6,400 scans.",
    keyResult:
      'The custom CNN achieved 98.3% test accuracy compared with 40.41% for ImageNet-pretrained ResNet18, highlighting the potential impact of domain mismatch in medical imaging.',
    interpretation:
      'Domain mismatch explains transfer-learning underperformance: ImageNet-trained filters target features less relevant to grayscale medical imaging.',
    limitations: [
      'Uses 2D axial MRI slices rather than volumetric 3D imaging.',
      'Evaluated on a single public dataset only.',
    ],
    contribution:
      "Led the comparison of lightweight CNNs and ResNet18 variants for Alzheimer's MRI classification using 6,400 scans, where the custom CNN achieved 98.3% test accuracy compared with 40.41% for ImageNet-pretrained ResNet18.",
    links: {
      paper: 'https://ieeexplore.ieee.org/abstract/document/11681515/',
      code: 'https://www.kaggle.com/code/abdulrafesajid/alzheimer-mri-disease-classification-97-accuracy',
    },
    diagramType: 'alzheimers',
  },
  {
    id: 'cross-dataset-intrusion-detection',
    title: 'Where Does Cross-Dataset Intrusion Detection Fail? Investigating Model Reliance, Feature Shift, and the Limits of Feature Removal',
    authors: [
      'Syed Shaz Ahmed',
      'Mohammed Abdul Rafe Sajid',
      'Abhinav Vanam',
      'Mohaseen Hussain B',
      'Mohammed Azam Ali Khan',
      'Dr D Jayaram',
    ],
    status: 'Accepted',
    venueStatus: "2026 International Hybrid Conference on Decision Aid Sciences and Applications (DASA'26)",
    researchArea: 'Cybersecurity & Distribution Shift',
    statusFraming: 'Bidirectional cross-dataset evaluation (CICIDS2017 and CSE-CIC-IDS2018)',
    researchQuestion:
      'When intrusion-detection models are transferred between CICIDS2017 and CSE-CIC-IDS2018, where do they fail, and how do feature reliance and distribution shifts contribute to their generalisation limitations?',
    problemExplanation:
      'Intrusion-detection models often achieve high in-dataset accuracy while struggling to generalise across network traffic datasets with shifted feature distributions.',
    methodology:
      'Conducted bidirectional cross-dataset evaluation between CICIDS2017 and CSE-CIC-IDS2018, analysing SHAP-based feature reliance, benign-feature distribution shift, and matched-control feature-removal experiments.',
    keyResult:
      'Investigated bidirectional cross-dataset generalisation using SHAP-based feature analysis, benign-feature distribution shift and matched-control feature-removal experiments to examine why intrusion-detection models fail across datasets.',
    contribution:
      'Contributed to the bidirectional cross-dataset evaluation between CICIDS2017 and CSE-CIC-IDS2018, analysing SHAP-based feature reliance, benign-feature distribution shift and matched-control feature-removal experiments.',
    links: {
      paper: 'https://drive.google.com/file/d/1MO4r8CQlMMU2cep8KPXY14YCcbRX8PMN/view?usp=sharing',
    },
    diagramType: 'generic',
  },
  {
    id: 'cifar10-comparative-study',
    title: 'A Comparative Study of Optimization Algorithms, Regularization Techniques, and CNN Architectures for CIFAR-10 Image Classification',
    authors: [
      'Akber Hussain',
      'Mohammed Abdul Rafe Sajid',
      'Abdul Raheem',
      'Mohammed Sufiyan Ahmed',
      'Mohammed Hamza Jaweed',
      'Sairam Utukuru',
    ],
    status: 'Published',
    venueStatus: '4th International Conference on Sustainable Computing and Smart Systems (ICSCSS 2026), IEEE · pp. 1854–1860',
    researchArea: 'Computer Vision & Deep Learning',
    statusFraming: 'Systematic comparative benchmark on CIFAR-10',
    researchQuestion:
      'How do different optimization algorithms, regularization techniques and CNN architectures compare in their effectiveness for CIFAR-10 image classification?',
    problemExplanation:
      'Design factors are often studied individually, making it harder to compare their relative effects under consistent experimental conditions on a shared benchmark.',
    methodology:
      'Comparative study evaluating nine optimization algorithms, six regularization techniques, and seven CNN architectures for CIFAR-10 image classification.',
    keyResult:
      'Systematically benchmarked nine optimizers, six regularization techniques and seven CNN architectures to examine their effects on CIFAR-10 classification performance.',
    contribution:
      'A comparative study evaluating nine optimization algorithms, six regularization techniques and seven CNN architectures for CIFAR-10 image classification.',
    links: {
      paper: 'https://ieeexplore.ieee.org/abstract/document/11646073',
    },
    diagramType: 'generic',
  },
  {
    id: 'scaffold-episodic-meta-learning',
    title: 'Scaffold-Episodic Meta-Learning with Context-Conditioned LoRA for Few-Shot Molecular Generation',
    authors: [
      'Abdul Raheem',
      'Mohammed Abdul Rafe Sajid',
      'Mubashir Shahwez',
      'Mukassir Ahmed Farooqui',
      'Akber Hussain',
      'Sairam Utkuru',
    ],
    status: 'Accepted',
    venueStatus: '4th International Conference on Disruptive Technologies (ICDT 2026), IEEE',
    researchArea: 'Generative AI & Meta-Learning',
    statusFraming: 'Few-shot molecular generation framework (Meta-LoRA)',
    researchQuestion:
      'Can scaffold-family episodic meta-learning combined with context-conditioned LoRA support few-shot molecular generation while preserving the structural and chemical grammar of generated molecules?',
    problemExplanation:
      'Adapting generative models to new molecular scaffold families with limited examples risks violating structural and chemical grammar constraints.',
    methodology:
      'Meta-LoRA combines scaffold-family episodic meta-learning with context-conditioned low-rank adaptation for few-shot molecular generation.',
    keyResult:
      'Combines scaffold-family episodic meta-learning with context-conditioned low-rank adaptation to support few-shot molecular generation while preserving chemical grammar.',
    contribution:
      'Contributed to Meta-LoRA for few-shot molecular generation, combining scaffold-family episodic meta-learning with context-conditioned low-rank adaptation to preserve chemical grammar.',
    links: {
      paper: 'https://drive.google.com/file/d/1t-wxm4Xbx2pxFc7neQ57KbPbm_5URLuT/view?usp=sharing',
    },
    diagramType: 'generic',
  },
  {
    id: 'amos-quantization-sensitivity',
    title: 'AMOS: A Single-Pass Signal for Low-Bit Quantization Sensitivity in Pretrained Vision Models',
    authors: [
      'Abdul Raheem',
      'Ramakrishna Kolikipogu',
      'Appala Meenakshi Sindhuja',
      'Rashi Kaur',
      'Mohammed Abdul Rafe Sajid',
      'Santhosh Voruganti',
    ],
    status: 'Accepted',
    venueStatus: '5th International Conference on Innovations in Data Analytics (ICIDA 2026), Springer',
    researchArea: 'Efficient AI & Model Quantization',
    statusFraming: 'Evaluated across 46 pretrained vision models on CIFAR-100 and ImageNetV2',
    researchQuestion:
      'Can the sensitivity of pretrained vision models to low-bit quantization be estimated efficiently using a single-pass signal, without repeatedly evaluating quantized models?',
    problemExplanation:
      'Measuring quantization sensitivity by repeatedly quantizing and evaluating candidate pretrained models is computationally expensive.',
    methodology:
      'Evaluated AMOS, a single-pass signal for low-bit quantization sensitivity, across 46 pretrained vision models on CIFAR-100 and ImageNetV2.',
    keyResult:
      'Introduces and evaluates a single-pass signal for estimating low-bit quantization sensitivity across 46 pretrained vision models on CIFAR-100 and ImageNetV2.',
    contribution:
      'Contributed to evaluating AMOS, a single-pass signal for low-bit quantization sensitivity, across 46 pretrained vision models on CIFAR-100 and ImageNetV2.',
    links: {
      paper: 'https://drive.google.com/file/d/1cCfayP85IjSiKzNfhm5pvMYTBwc96ACw/view?usp=sharing',
    },
    diagramType: 'generic',
  },
];

export const researchThemeGraph: ResearchThemeGraph = {
  'Distribution Shift': ['fairness-distribution-shift', 'alzheimers-domain-mismatch', 'cross-dataset-intrusion-detection'],
  'Structured Reasoning': ['llm-reasoning-string-rewriting'],
  'Transparency & Accountability': ['tracer', 'clinical-action-authorization'],
  'Fairness': ['fairness-distribution-shift'],
  'Reliability & Evaluation': [
    'llm-reasoning-string-rewriting',
    'cifar10-comparative-study',
    'amos-quantization-sensitivity',
  ],
  'Generative AI & Meta-Learning': ['scaffold-episodic-meta-learning'],
};

export const researchThemes = [
  { id: 'trustworthy-ai', label: 'Trustworthy AI', description: 'Fairness, reliability, transparency, accountability' },
  { id: 'llm-reasoning', label: 'LLM Reasoning & Evaluation', description: 'Structured reasoning, verification, prompting' },
  { id: 'robust-ml', label: 'Robust Machine Learning', description: 'Distribution shift, domain mismatch, empirical evaluation' },
  { id: 'intelligent-systems', label: 'Intelligent Systems', description: 'Computer vision, multi-agent systems' },
];
