"use client";

import styled, { keyframes } from "styled-components";
import PageContainer from "@/components/atoms/PageContainer";
import Card from "@/components/atoms/Card";
import Grid from "@/components/atoms/Grid";
import FlexColumn from "@/components/atoms/FlexColumn";
import Divider from "@/components/atoms/Divider";
import Spacer from "@/components/atoms/Spacer";

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const SkeletonLine = styled.div<{ width?: string; height?: string; $marginBottom?: string }>`
  height: ${(props) => props.height || "20px"};
  width: ${(props) => props.width || "100%"};
  background: linear-gradient(
    to right,
    var(--color-border) 0%,
    #f0f0f0 50%,
    var(--color-border) 100%
  );
  background-size: 1000px 100%;
  animation: ${shimmer} 2s infinite linear;
  border-radius: var(--radius-sm);
  margin-bottom: ${(props) => props.$marginBottom || "var(--spacing-sm)"};
`;

const SkeletonButton = styled.div`
  width: 150px;
  height: 40px;
  background: linear-gradient(
    to right,
    var(--color-border) 0%,
    #f0f0f0 50%,
    var(--color-border) 100%
  );
  background-size: 1000px 100%;
  animation: ${shimmer} 2s infinite linear;
  border-radius: var(--radius-lg);
`;

export default function LoadingSkeleton() {
  return (
    <PageContainer>
      <Card maxWidth="1000px">
        {/* Title */}
        <SkeletonLine width="300px" height="30px" />
        <Spacer variant="md" />

        <Grid>
          <FlexColumn>
            {/* Section Title */}
            <SkeletonLine width="120px" height="20px" />
            <Divider />
            
            {/* Content lines */}
            <SkeletonLine width="90%" />
            <SkeletonLine width="85%" />
            <SkeletonLine width="80%" />
            <SkeletonLine width="88%" />
            <SkeletonLine width="92%" />
            <SkeletonLine width="87%" />
            
            <Spacer variant="md" />
            <SkeletonButton />
          </FlexColumn>

          <FlexColumn>
            {/* Section Title */}
            <SkeletonLine width="120px" height="20px" />
            <Divider />
            
            {/* Content lines */}
            <SkeletonLine width="95%" />
            <SkeletonLine width="88%" />
            <SkeletonLine width="92%" />
            <SkeletonLine width="85%" />
            <SkeletonLine width="90%" />
          </FlexColumn>
        </Grid>
      </Card>
    </PageContainer>
  );
}

