#!/usr/bin/env node
import { Command } from 'commander';
import { createBoardsCommand } from '@/cli/boards';
import { createCardsCommand } from '@/cli/cards';

const program = new Command();

program
    .name('ntrello')
    .description('Trello CLI - manage boards and cards from the command line')
    .version('1.0.0');

program.addCommand(createBoardsCommand());
program.addCommand(createCardsCommand());

program.parseAsync(process.argv);
