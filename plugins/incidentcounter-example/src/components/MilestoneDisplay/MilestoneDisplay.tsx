import { Flex, Text } from '@backstage/ui';
import type { Milestone } from '../../types';

export function MilestoneDisplay({ milestone }: { milestone: Milestone }) {
  return (
    <Flex direction="column" gap="2" align="center">
      <Text variant="title-large" style={{ fontSize: '4rem', lineHeight: 1 }}>
        {milestone.emoji}
      </Text>
      <Text variant="body-medium" color="secondary" style={{ fontStyle: 'italic' }}>
        {milestone.message}
      </Text>
    </Flex>
  );
}
