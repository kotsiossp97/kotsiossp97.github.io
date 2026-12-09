import { Container, Divider, Typography } from "@mui/material";
import React from "react";

interface IPageContentProps extends React.PropsWithChildren {
  title?: string;
}

const PageContent: React.FC<IPageContentProps> = ({ title, children }) => {
  return (
    <Container
      component="section"
      sx={{ paddingTop: 4, paddingBottom: 15 }}
      maxWidth="xl"
    >
      {title && (
        <>
          <Typography
            color="primary"
            variant="h3"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: "bold",
            }}
          >
            {title}
          </Typography>
          <Divider sx={{ mb: 3 }} />
        </>
      )}
      {children}
    </Container>
  );
};

export default PageContent;
