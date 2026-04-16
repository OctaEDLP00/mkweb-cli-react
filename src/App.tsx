import { useState, useEffect } from 'react';
import { Text, Box, Newline } from 'ink';
import { Status } from './interfaces/enums/Status';

export interface IAppProps {
  /** Initial name to display in the CLI */
  name?: string;
}

/**
 * Main Application component for the CLI
 * @param {IAppProps} props - Component properties
 */
export default function App({ name = 'Stranger' }: IAppProps) {
  const [status, setStatus] = useState<Status>(Status.LOADING);

  useEffect(() => {
    const timer = setTimeout(() => setStatus(Status.SUCCESS), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box flexDirection="column" borderStyle="round" borderColor="cyan" padding={1}>
      <Text>
        Hello, <Text color="green" bold>{name}</Text>!
      </Text>
      <Newline />
      <Text>
        Status: {status === Status.LOADING ? <Text color="yellow">⏳ Loading...</Text> : <Text color="green">✅ Ready</Text>}
      </Text>
    </Box>
  );
};
