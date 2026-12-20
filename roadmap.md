# AI Scenario Companion --- Project Roadmap

**Project type:** Self-hosted, persistent, multi-character
conversational roleplay platform with integrated image generation\
**Status:** Planning\
**Version:** 1.0\
**Last updated:** 2026-12-01

------------------------------------------------------------------------

## 1. Product vision

Build a self-hosted application where a user creates an interactive
scenario, chooses which character they will play, and interacts with one
or more AI-controlled characters.

The AI characters should: - Have distinct identities, personalities,
appearances, relationships, and backgrounds. - Remember important events
and details across conversations and sessions. - Participate in
scenarios with multiple AI characters. - Send generated images naturally
inside the conversation when appropriate. - Continue an existing
scenario after the user leaves and returns. - Respect the scenario's
established setting, timeline, and character relationships.

The goal is not simply to build an image generator. It is to build a
persistent interactive world in which AI characters can communicate
through text and images.

## 2. Product principles

1.  **Local-first and self-hosted:** Prefer models and tools that can
    run on hardware controlled by the project owner. Avoid mandatory
    paid APIs and per-generation services.
2.  **No artificial generation credits:** The application should not
    impose a subscription or credit wall. Actual throughput will depend
    on available hardware, electricity, storage, and model requirements.
3.  **Persistent scenarios:** Conversations, character details,
    important events, and image references must survive application
    restarts.
4.  **Character consistency:** A character's personality and visual
    identity should remain recognizable across messages and generated
    images.
5.  **User control:** The user controls their own character. Autonomy,
    image generation, and proactive behavior should be configurable.
6.  **Modular architecture:** Chat, memory, scenario management, and
    image generation should be separable so models and tools can be
    replaced later.

## 3. Agreed initial product decisions

-   [x] Users can create scenarios from a natural-language description.
-   [x] Users choose which character they control.
-   [x] A scenario can contain multiple AI-controlled characters.
-   [x] Scenarios persist between sessions.
-   [x] Images can appear naturally inside the chat, rather than
    requiring a separate image-generation page.
-   [ ] Users can edit scenario and character details before starting.
-   [ ] Users can configure how autonomous characters are.
-   [ ] Users can inspect, correct, and manage memories.

## 4. Proposed technology stack

  -----------------------------------------------------------------------
  Layer                   Initial choice          Responsibility
  ----------------------- ----------------------- -----------------------
  Frontend                Next.js + TypeScript    Scenario dashboard,
                                                  creation flow, chat
                                                  interface, settings

  Application/API backend Python + FastAPI        Scenario orchestration,
                                                  AI coordination,
                                                  image-generation jobs

  Language model runtime  Ollama initially        Run and communicate
                                                  with a locally hosted
                                                  LLM

  Image-generation        ComfyUI                 Execute
  runtime                                         image-generation
                                                  workflows

  Image models            Start with a model that Generate images
                          fits available          
                          hardware; evaluate SDXL 
                          or FLUX variants        

  Character consistency   Reference images and    Preserve character
                          IP-Adapter or           identity
                          equivalent; evaluate    
                          LoRA later              

  Database                PostgreSQL              Users, scenarios,
                                                  characters, messages,
                                                  events, memories, image
                                                  metadata

  Image storage           Local filesystem        Store generated images
                          initially               and reference images

  Background jobs         Add a job queue when    Handle image generation
                          needed                  and scheduled scenario
                                                  events
  -----------------------------------------------------------------------

**Architecture note:** Keep the frontend independent from the model
runtimes. FastAPI should coordinate the LLM and image-generation
services through adapters. This makes it possible to replace Ollama,
ComfyUI, or a model without rebuilding the whole application.

**Hardware note:** Local generation is not free of resource costs. The
computer running the models determines whether generation is practical
and how long it takes. Begin with a small model and low image settings
that fit the available hardware; do not make SDXL or FLUX a requirement
until hardware has been tested.

## 5. High-level architecture

``` text
Next.js Frontend
      |
      v
FastAPI Application Backend
      |
      +---- Scenario and Character Manager
      |
      +---- Conversation Orchestrator
      |          |
      |          +---- Local LLM (Ollama)
      |          |
      |          +---- Memory Retrieval
      |
      +---- Image Generation Manager
      |          |
      |          +---- ComfyUI
      |                   |
      |                   +---- Image Model
      |                   +---- Character Reference / Consistency
      |
      +---- PostgreSQL
      |
      +---- Local Image Storage
```

## 6. Development roadmap

Use the checkboxes to track progress. A phase should be considered
complete only when its acceptance criteria are met.

### Phase 0 --- Project setup and technical validation

**Goal:** Establish the repository, development environment, and
feasibility of local AI on the available hardware.

-   [ ] Create the project repository and initial folder structure.
-   [ ] Decide whether to use a monorepo or separate frontend/backend
    repositories.
-   [ ] Set up Next.js with TypeScript.
-   [ ] Set up Python and FastAPI.
-   [ ] Set up PostgreSQL for local development.
-   [ ] Add environment-variable handling and a safe example
    configuration.
-   [ ] Test Ollama with at least one locally runnable language model.
-   [ ] Test ComfyUI and one image-generation workflow.
-   [ ] Record model download sizes, RAM/VRAM use, generation time, and
    output quality.
-   [ ] Decide which machine will run the AI services if the development
    computer cannot handle them.

**Acceptance criteria** - Frontend and backend start locally. - Backend
can connect to PostgreSQL. - Backend can send a test prompt to the local
LLM. - A test image can be generated locally, or a documented hardware
limitation and alternative execution machine are agreed.

### Phase 1 --- Application shell and scenario management

**Goal:** Create the application structure and allow users to create,
save, edit, and reopen scenarios.

-   [ ] Build the main dashboard.
-   [ ] Add a "New Scenario" flow.
-   [ ] Accept a natural-language scenario description.
-   [ ] Collect a scenario title and optional setting/time period.
-   [ ] Save scenarios to PostgreSQL.
-   [ ] List existing scenarios on the dashboard.
-   [ ] Add edit, archive, and delete actions.
-   [ ] Add a scenario detail page.

**Acceptance criteria** - A user can create a scenario, close the
application, reopen it, and find the scenario unchanged. - A user can
edit and delete a scenario. - Scenario data is not stored only in
browser state.

### Phase 2 --- Character creation and scenario setup

**Goal:** Turn a scenario description into editable characters and
relationships.

-   [ ] Design the character data model.
-   [ ] Extract possible characters from the scenario description using
    the LLM.
-   [ ] Let the user select the character they will control.
-   [ ] Mark other characters as AI-controlled.
-   [ ] Support multiple AI-controlled characters in one scenario.
-   [ ] Store each character's name, role, background, personality,
    appearance, and relationships.
-   [ ] Allow users to edit generated character details before starting.
-   [ ] Add optional reference-image upload for a character.
-   [ ] Save the scenario's setting, timeline, and initial situation.

**Acceptance criteria** - A scenario can contain one user-controlled
character and multiple AI-controlled characters. - Character details
remain available after restarting the application. - The user can
correct details the LLM extracted incorrectly. - The AI does not write
actions or dialogue on behalf of the user-controlled character.

### Phase 3 --- Basic conversational engine

**Goal:** Make the characters hold coherent conversations within the
scenario.

-   [ ] Create the chat interface.
-   [ ] Send and display user messages.
-   [ ] Connect FastAPI to the local LLM.
-   [ ] Build prompts from scenario context and character profiles.
-   [ ] Generate replies as the appropriate AI-controlled character.
-   [ ] Support conversations involving multiple AI characters.
-   [ ] Store messages in PostgreSQL.
-   [ ] Load chat history when reopening a scenario.
-   [ ] Add loading, error, retry, and model-unavailable states.
-   [ ] Add basic controls for model selection and generation settings.

**Acceptance criteria** - The user can have a multi-turn conversation
with an AI character. - The character follows its profile and the
scenario setting. - Messages persist and appear in the correct order
after reopening the scenario. - Multiple AI characters can speak without
being confused with one another.

### Phase 4 --- Persistent memory and continuity

**Goal:** Make scenarios feel continuous across long conversations and
separate sessions.

-   [ ] Separate recent chat history from long-term memories.
-   [ ] Define memory categories: facts, preferences, promises, events,
    relationships, and ongoing goals.
-   [ ] Extract candidate memories from conversations.
-   [ ] Store memories with source message, timestamp, and
    scenario/character association.
-   [ ] Retrieve relevant memories before generating a reply.
-   [ ] Create summaries for older conversation segments to control
    context size.
-   [ ] Track important scenario events and the current state of the
    story.
-   [ ] Add a memory viewer.
-   [ ] Allow users to correct or delete incorrect memories.
-   [ ] Test recall of details from earlier sessions.

**Acceptance criteria** - A character can recall a relevant detail from
a previous session. - A character does not treat every old message as
equally important. - Users can inspect and correct stored memories. -
Memory retrieval is scoped to the correct scenario and character.

### Phase 5 --- Image generation inside chat

**Goal:** Allow AI characters to send images as part of the
conversation.

-   [ ] Connect the backend to ComfyUI.
-   [ ] Create a first text-to-image workflow.
-   [ ] Add an image-generation job state: queued, running, completed,
    failed.
-   [ ] Let the LLM request an image through a structured tool/action
    rather than relying on a vague text convention.
-   [ ] Define when image generation is appropriate.
-   [ ] Generate an image prompt using the character profile, current
    scene, and requested change.
-   [ ] Store generated images locally and save metadata in PostgreSQL.
-   [ ] Display images inline in the chat.
-   [ ] Link each image to its scenario, character, prompt, and
    originating message.
-   [ ] Add retry and cancellation where supported.
-   [ ] Add image-generation settings and a user-controlled
    enable/disable option.

**Acceptance criteria** - An AI character can send an image that appears
in the conversation. - The image is saved and remains visible after
reopening the scenario. - Image-generation failures do not break the
chat. - The user can distinguish generated images from ordinary text
messages.

### Phase 6 --- Visual character consistency

**Goal:** Keep the same character recognizable across different images,
outfits, poses, and scenes.

-   [ ] Create or select a canonical reference image for each character.
-   [ ] Store visual descriptions separately from personality and
    background.
-   [ ] Test reference-image conditioning with IP-Adapter or an
    equivalent method.
-   [ ] Test different poses, camera angles, clothing, lighting, and
    locations.
-   [ ] Establish a reusable image workflow for each supported model.
-   [ ] Add optional character-specific LoRA training as a later
    experiment.
-   [ ] Track which model, workflow, reference, and settings produced
    each image.
-   [ ] Add controls to regenerate or replace a character's reference
    image.

**Acceptance criteria** - A character remains recognizably the same
person across a small test set of different scenes. - Changing clothing
or hairstyle does not unnecessarily change the character's face and
identity. - The system can reuse the character's reference information
in later sessions.

### Phase 7 --- Autonomy, promises, and scheduled events

**Goal:** Let characters follow up on previous conversations and
initiate appropriate story developments.

-   [ ] Detect promises, plans, and future intentions in messages.
-   [ ] Store them as pending scenario events with due conditions or
    times.
-   [ ] Add an event scheduler/worker.
-   [ ] Define what "later" means in scenario time versus real-world
    time.
-   [ ] Let characters bring up pending events when the scenario
    resumes.
-   [ ] Support optional proactive messages.
-   [ ] Allow characters to propose actions without overriding the
    user's control.
-   [ ] Add autonomy settings per scenario.
-   [ ] Add safeguards against repeated, excessive, or unwanted messages
    and image generation.

**Acceptance criteria** - If a character promises to show a new
hairstyle later, that promise is remembered. - The character can follow
up at an appropriate point when the scenario is active again. - Users
can pause or disable proactive behavior. - Scheduled events do not
silently alter the user's character or send unwanted messages.

### Phase 8 --- User experience, reliability, and privacy

**Goal:** Make the application comfortable and reliable for everyday
use.

-   [ ] Improve the dashboard and scenario creation experience.
-   [ ] Add character profile and gallery views.
-   [ ] Add search and filtering for scenarios and messages.
-   [ ] Add image download and deletion.
-   [ ] Add export and backup for scenario data.
-   [ ] Add database backup and restore instructions.
-   [ ] Add logging and clear error reporting.
-   [ ] Add authentication if the application will be accessible by more
    than one person or over a network.
-   [ ] Keep model files, credentials, and private images out of source
    control.
-   [ ] Document local setup, model installation, and troubleshooting.

**Acceptance criteria** - The application can recover from a backend or
model restart without losing saved conversations. - Users can back up
and restore scenario data. - Private data and local model services are
not unintentionally exposed to the public internet.

## 7. Initial database entities

The exact schema will evolve, but these are the likely core entities:

-   **User:** application account and preferences, if accounts are
    needed.
-   **Scenario:** title, description, setting, timeline, status, and
    configuration.
-   **Character:** scenario, name, role, personality, background,
    appearance, and control type.
-   **Relationship:** links between characters and the nature of their
    relationship.
-   **Message:** scenario, speaker, content, timestamp, and message
    type.
-   **Memory:** scenario/character association, memory type, content,
    importance, and source.
-   **ScenarioEvent:** promises, plans, pending events, and completion
    state.
-   **ImageAsset:** file path, character, scenario, prompt, model,
    workflow, and originating message.
-   **GenerationJob:** job status, settings, timestamps, and error
    information.

## 8. Important design rules

-   The user controls their own character; the AI controls only
    AI-designated characters.
-   Each AI character must have a clear identity and role.
-   Scenario facts should take priority over invented details.
-   The system should distinguish established facts from uncertain or
    newly generated details.
-   Memory must be scoped so information from one scenario does not leak
    into another.
-   Generated images should use the correct character reference and
    scenario context.
-   Image generation should be asynchronous so a slow generation does
    not freeze the conversation.
-   A character's promise or plan should be stored as structured data,
    not only buried in chat history.
-   The application should not claim that an image was generated until
    the generation service reports success.

## 9. First milestone: a small end-to-end prototype

Do not try to build every feature at once. The first meaningful
prototype should prove this complete flow:

1.  Open the application.
2.  Create a scenario from a natural-language description.
3.  Review and edit the characters extracted from it.
4.  Choose the character controlled by the user.
5.  Start a conversation with one AI-controlled character.
6.  Close and reopen the scenario.
7.  Confirm the conversation and character details persist.

Only after this works should image generation be integrated into the
chat.

## 10. Progress tracker

Update this section as development proceeds.

  -----------------------------------------------------------------------
  Milestone               Status                  Notes
  ----------------------- ----------------------- -----------------------
  Product concept and     Defined                 Initial decisions
  requirements                                    agreed

  Architecture and        Not started             Confirm local hardware
  technology validation                           and model feasibility

  Scenario management     Not started             

  Character creation      Not started             

  Conversational engine   Not started             

  Persistent memory       Not started             

  Chat image generation   Not started             

  Visual consistency      Not started             

  Autonomy and scheduled  Not started             
  events                                          

  Reliability and         Not started             
  documentation                                   
  -----------------------------------------------------------------------

**Current next action:** Complete Phase 0 --- set up the project and
test local LLM and image-generation models on the hardware that will run
them.
