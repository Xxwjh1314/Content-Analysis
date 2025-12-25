CREATE TABLE `influencer_analysis` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nickname` varchar(255) NOT NULL,
	`platforms` json,
	`totalFollowers` int,
	`totalViews` int,
	`contentThemes` json,
	`interactionData` json,
	`contentAnalysis` longtext,
	`businessModel` longtext,
	`keyInsights` json,
	`status` enum('pending','analyzing','completed','failed') NOT NULL DEFAULT 'pending',
	`errorMessage` text,
	`userId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `influencer_analysis_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `search_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`nickname` varchar(255) NOT NULL,
	`analysisId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `search_history_id` PRIMARY KEY(`id`)
);
