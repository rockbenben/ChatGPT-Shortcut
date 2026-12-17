import React from "react";
import { UserCard } from "./UserCard";
import { FavoriteCard } from "./FavoriteCard";
import { DataCard } from "./DataCard";
import { CommunityCard } from "./CommunityCard";
import type { PromptCardProps } from "./types";

const PromptCard: React.FC<PromptCardProps> = (props) => {
  switch (props.type) {
    case "user": {
      const { type, ...card } = props;
      return <UserCard {...card} />;
    }
    case "favorite": {
      const { type, ...card } = props;
      return <FavoriteCard {...card} />;
    }
    case "data": {
      const { type, ...card } = props;
      return <DataCard {...card} />;
    }
    case "community": {
      const { type, ...card } = props;
      return <CommunityCard {...card} />;
    }
    default:
      return null;
  }
};

export default React.memo(PromptCard);
