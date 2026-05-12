type Card = {
  uid: string;
  description: string;
};

type HomeProps = {
  card: Card;
};

type CreateCardProps = {
  onCardCreated: (uid: string, description: string) => void;
};

type RedeemResponse = {
  status: 'ok';
  card_uid: string;
};

export type { Card, HomeProps, CreateCardProps, RedeemResponse };
