import { Conversations, type ConversationsProps } from '@ant-design/x';
export type GenUXConversationsProps = ConversationsProps;
export default function GenUXConversations(props: GenUXConversationsProps) {
  return (
    <div className="genux-history">
      <Conversations {...props} />
    </div>
  );
}
