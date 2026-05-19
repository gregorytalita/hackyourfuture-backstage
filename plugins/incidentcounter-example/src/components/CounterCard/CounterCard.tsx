import { Card, CardBody, Flex, Text } from '@backstage/ui';
import { MilestoneDisplay } from '../MilestoneDisplay';
import { getMilestone } from '../../milestones';

export function CounterCard({ days }: { days: number }) {
  const milestone = getMilestone(days);

  return (
    <Card>
      <CardBody>
        <Flex direction="column" gap="4" align="center" py="6">
          <MilestoneDisplay milestone={milestone} />
          <Text
            variant="title-large"
            style={{ fontSize: '5rem', fontWeight: 'bold', lineHeight: 1 }}
          >
            {days}
          </Text>
          <Text variant="title-small">
            {days === 1 ? 'day without incidents' : 'days without incidents'}
          </Text>
        </Flex>
      </CardBody>
    </Card>
  );
}
