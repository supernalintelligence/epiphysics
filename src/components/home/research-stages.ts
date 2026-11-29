export const researchStages = [
  { id: 'observe', label: 'Observe', title: 'Record the available evidence.', description: 'Save sources as they arrive, including revisions and the time each version was collected.',
    example: 'Monday. Save the team’s task list and messages, and note when each one was saved.' },
  { id: 'represent', label: 'Represent', title: 'Compare different descriptions.', description: 'Propose entities and relationships at different scales. Treat each representation as a hypothesis to test.',
    example: 'Describe the team two ways. A counts the open tasks. B maps who is waiting on whom.' },
  { id: 'predict', label: 'Predict', title: 'Register a prediction.', description: 'Record a probability, deadline, and resolution rule before the outcome is observed.',
    example: 'Before Friday, each description gives a chance that the update ships. A says 70%. B says 40%. Both guesses are saved with the date.' },
  { id: 'evaluate', label: 'Evaluate', title: 'Compare predictions with outcomes.', description: 'Give methods the same questions and evidence. Account for failures, uncertainty, and cost alongside accuracy.',
    example: 'Friday. The update didn’t ship, so B’s guess was closer. The record also notes how much work each description took.' },
  { id: 'revise', label: 'Revise', title: 'Test the next representation.', description: 'Use completed experiments to propose changes, then evaluate those changes on new observations.',
    example: 'One week proves very little. Adjust B, keep A as the simple baseline, and test both again on new weeks.' },
] as const;
