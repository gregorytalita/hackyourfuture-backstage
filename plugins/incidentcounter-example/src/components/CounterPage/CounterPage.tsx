import { useState, useMemo } from 'react';
import { Header, Container, Flex, Button, Text } from '@backstage/ui';
import { CounterCard } from '../CounterCard';

function daysBetween(from: Date, to: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((to.getTime() - from.getTime()) / msPerDay);
}

const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

export function CounterPage() {
  const [lastIncident, setLastIncident] = useState<Date>(sevenDaysAgo);
  const days = useMemo(() => daysBetween(lastIncident, new Date()), [lastIncident]);

  const handleReset = () => setLastIncident(new Date());

  return (
    <>
      <Header title="Incident Counter" />
      <Container>
        <Flex direction="column" gap="4" align="center">
          <CounterCard days={days} />
          <Button variant="primary" destructive onPress={handleReset}>
            🚨 Report Incident
          </Button>
          <Text variant="body-x-small" color="secondary">
            Last incident: {lastIncident.toLocaleDateString()}
          </Text>
        </Flex>
      </Container>
    </>
  );
}
