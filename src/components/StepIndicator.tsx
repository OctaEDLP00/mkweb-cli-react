import React from 'react';
import { Text, Box } from 'ink';
import { StepStatus } from '../interfaces/enums/StepStatus';

interface Props { label: string, status: StepStatus }

/**
 * Visual indicator for a single step in a process
 * @param {string} label - The text to display
 * @param {StepStatus} status - Current status from Enum
 */
function StepIndicator({ label, status }: Props) {
  const icons = {
    [StepStatus.PENDING]: '○',
    [StepStatus.PROCESSING]: '▶',
    [StepStatus.COMPLETED]: '✔'
  };

  const colors = {
    [StepStatus.PENDING]: 'gray',
    [StepStatus.PROCESSING]: 'cyan',
    [StepStatus.COMPLETED]: 'green'
  };

  return (
    <Box>
      <Text color={colors[status]}>{icons[status]}</Text>
      <Text italic={status === StepStatus.PENDING}>{label}</Text>
    </Box>
  );
};

export default StepIndicator;
