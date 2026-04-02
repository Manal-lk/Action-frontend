import { chakra } from "@chakra-ui/react";

export const MemberAvatarsContainer = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
});

export const MemberAvatar = chakra("div", {
  base: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "10px",
    fontWeight: "500",
    color: "white",
    flexShrink: 0,
    overflow: "hidden",
  },
});

export const MemberAvatarImage = chakra("img", {
  base: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
});

export const AddMemberButton = chakra("button", {
  base: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    border: "1px dashed",
    borderColor: "updateAction.metadataFieldBorder",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    color: "updateAction.metadataFieldText",
    cursor: "pointer",
    flexShrink: 0,
    backgroundColor: "transparent",
    transition: "all 0.2s",
    
    _hover: {
      borderColor: "updateAction.borderActive",
      backgroundColor: "updateAction.hover",
    },
  },
});
