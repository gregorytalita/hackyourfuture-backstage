import { Card, CardBody, Flex, Box, Text } from '@backstage/ui';
import type { Quote } from '../../types';

export function QuoteCard({ quote }: { quote: Quote }) {
  return (
    <Card>
      <CardBody>
        <Flex direction="column" gap="4" align="center">
          <Box py="4" px="6" style={{ maxWidth: 640, textAlign: 'center' }}>
            <Text
              variant="title-medium"
              style={{ fontStyle: 'italic', lineHeight: 1.6 }}
            >
              &ldquo;{quote.text}&rdquo;
            </Text>
          </Box>
          <Text variant="body-medium" color="secondary">
            &mdash; {quote.author}
          </Text>
        </Flex>
      </CardBody>
    </Card>
  );
}
