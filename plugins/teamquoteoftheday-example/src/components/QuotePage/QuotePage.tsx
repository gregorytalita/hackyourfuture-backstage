import { useMemo } from 'react';
import { Header, Container, Flex, Button } from '@backstage/ui';
import { QuoteCard } from '../QuoteCard';
import { getRandomQuote } from '../../quotes';
import { useReducer } from 'react';

export function QuotePage() {
  const [refreshKey, refresh] = useReducer(n => n + 1, 0);
  const quote = useMemo(() => getRandomQuote(), [refreshKey]);

  return (
    <>
      <Header title="Quote of the Day" />
      <Container>
        <Flex direction="column" gap="4" align="center">
          <QuoteCard quote={quote} />
          <Button variant="secondary" onPress={refresh}>
            Show another quote
          </Button>
        </Flex>
      </Container>
    </>
  );
}
