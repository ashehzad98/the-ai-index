const aiPaths = [
  {
    id: "ml-data-science",
    title: "Classical ML & Data Science",
    description:
      "Building models that predict or classify using structured data — sales forecasts, fraud detection, recommendation systems. Involves statistics, regression/classification algorithms, and tools like Python, pandas, and scikit-learn. Requires solid math fundamentals (linear algebra, probability) and is the slowest path to entry, but the most foundational.",
    tools: ["Python", "pandas", "scikit-learn", "NumPy", "SQL"],
    skillFloor: "High — needs real math and stats background",
    timeToEmployable: "6-12+ months of consistent study"
  },
  {
    id: "llm-dev",
    title: "LLM Application Development",
    description:
      "Building apps that call AI models (like Claude or GPT) through an API and do something useful with the response — chatbots, content tools, summarizers. This is standard software engineering with an API call instead of a database query, so it's the fastest entry point for people who already code.",
    tools: ["Anthropic/OpenAI APIs", "RAG", "Vector databases", "Any backend language"],
    skillFloor: "Low-medium — mainly needs existing app-dev skills",
    timeToEmployable: "Weeks to a few months"
  },
  {
    id: "agents",
    title: "Agent Building",
    description:
      "One step beyond basic LLM apps — building systems where the AI decides which tool to call or which step to take next, often in multi-step workflows. Frameworks like LangChain, LangGraph, and CrewAI handle the orchestration. Conceptually it's branching logic where the AI picks the branch, not something fundamentally new.",
    tools: ["LangChain", "LangGraph", "CrewAI", "AutoGen"],
    skillFloor: "Medium — builds directly on LLM dev skills",
    timeToEmployable: "1-3 months on top of LLM dev basics"
  },
  {
    id: "fine-tuning",
    title: "Fine-tuning & Model Training",
    description:
      "Taking an existing open model (like Llama or Mistral) and retraining it on specific data so it performs better for a narrow use case. Requires GPU access, dataset preparation skills, and a real understanding of how training works — not just prompting. Most teams that claim to do this are actually just prompting clever, so genuine fine-tuning work is rarer than it sounds.",
    tools: ["PyTorch", "Hugging Face", "GPU compute (cloud or local)", "Dataset curation"],
    skillFloor: "High — needs deeper ML fundamentals than prompting",
    timeToEmployable: "4-8 months with ML basics already in place"
  },
  {
    id: "mlops",
    title: "MLOps & AI Infrastructure",
    description:
      "Deploying, scaling, and monitoring AI models in production — handling vector databases, inference speed, uptime, and cost. This is backend/infra engineering applied to AI systems rather than AI research itself, and it rewards people who already know servers, databases, and deployment.",
    tools: ["Pinecone/Weaviate/pgvector", "Docker", "Cloud infra (AWS/GCP)", "Monitoring tools"],
    skillFloor: "Medium-high — backend/infra experience helps a lot",
    timeToEmployable: "3-6 months if backend skills already exist"
  },
  {
    id: "research",
    title: "AI Research",
    description:
      "Developing new model architectures, training techniques, or theoretical advances — the kind of work published in papers and done at labs or in academia. Requires strong theoretical math and CS grounding, usually a graduate-level background. Not a realistic short-term entry point for most self-taught developers.",
    tools: ["Strong math/stats background", "PyTorch/JAX", "Academic paper reading"],
    skillFloor: "Very high — typically needs formal advanced education",
    timeToEmployable: "Years, usually via graduate study"
  },
  {
    id: "no-code",
    title: "No-code/Low-code AI Tooling",
    description:
      "Building AI-powered workflows using visual tools like Zapier, Make, or n8n without writing much code. Lowest barrier to entry, but also the most saturated and easiest for anyone to replicate, which makes it hard to build a durable advantage or income from.",
    tools: ["Zapier", "Make", "n8n", "Bubble + AI plugins"],
    skillFloor: "Very low — minimal technical background needed",
    timeToEmployable: "Days to a few weeks"
  }
];

export default aiPaths;