import * as Yup from 'yup';

import { AddFeedFormValues } from '../_types';

export const ADD_FEED_INITIAL_VALUES: AddFeedFormValues = {
    feedUrl: '',
    jobElement: '',
};

const feedUrlRegex = /^https?:\/\/[a-zA-Z0-9.-]+\/.*\.xml$/;

export const addFeedSchema = Yup.object({
    feedUrl: Yup.string().matches(feedUrlRegex, 'Please enter a valid feed url').required('Feed URL is required'),
    jobElement: Yup.string().required('Job element name is required'),
});

export const LOADING_COPY = {
    locating: {
        title: "Feed file found. We'll extract your feed details next",
        description: 'Usually takes up to a minute',
    },
    analysing: {
        title: "We're analysing your feed and matching it to our job format",
        description: 'Usually takes up to a minute',
    },
};
