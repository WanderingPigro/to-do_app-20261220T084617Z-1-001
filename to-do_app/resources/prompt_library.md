# Prompt Library

## The Inital Claude Prompt
```
I'm new to React and want to learn it by building something real, rather than just reading docs. I want to use modern React paradigms, functional components and hooks, nothing outdated like class components.

I'm using React 19 with Vite. Please explain any concepts you introduce as we go, since I'm a beginner.

My first project: a simple to-do list app.

- A list of to-do items, each with text and a "done" status
- Two columns: "To-Do" and "Complete", items show in one or the other depending on their status
- A way to add new items
- A way to mark items complete
- A way to delete items
- Starting items load from a local JSON file
- No backend, no deployment, this is a local practice project only
- Style it cleanly as we go — decent spacing, alignment, a simple cohesive color palette, and basic hover/focus states on interactive elements. It should look like a real small app, not an unstyled prototype.

I don't want to build this in one shot. I want to break it into small, logical steps, and work through them one at a time.

Before listing the logical steps, ask me any clarifying questions about missing or ambiguous details that would meaningfully affect how the app is planned, but skip minor styling or naming choices, I'll handle those as we go. Once I've answered, list out all the logical steps you'd break this build into, so I can see the full plan before we start on step 1.

When making plans use this filename format `[[N]-step-name]-plan.md`, using the format outlined in `plan-blueprint.md`

Note: I have already run `npm create vite@latest my-app -- --template react` and have the dev server running.
```


## The First Plan Prompt
```
That step list looks good, let's start with step 1: [step name from the step list].

Can you do two things:

1. Create a [[N]-step-name]-plan.md covering just this step. Make it purely implementation instructions for GitHub Copilot's agent, no explanations in the plan itself, and explicitly note what NOT to build yet (anything from later steps).
2. Separately, explain to me what concepts this step introduces, since I'm still learning. I want to understand what Copilot is about to build before I hand off the plan.
```


## The Next Logical Step Prompt
```
Step [N] is done, [brief note of what exists now]. 

Let's move to step [N]: [step name from the step list].

Can you do two things:

1. Create a [[N]-step-name]-plan.md covering just this step. Make it purely implementation instructions for GitHub Copilot's agent, no explanations in the plan itself, and explicitly note what NOT to build yet (anything from later steps).
2. Separately, explain to me what concepts this step introduces, since I'm still learning. I want to understand what Copilot is about to build before I hand off the plan.
```

## Passing Plan Files to Copilot Prompt
```
Read [step-name].md and implement everything in it. Follow the steps in order and stick to what's listed under 'What NOT to build yet', don't add anything beyond this step's scope.
```