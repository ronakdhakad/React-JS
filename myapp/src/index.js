import React from 'react';
import {createRoot} from 'react-dom/client';
import content from './test2.jsx';

var root=document.getElementById("root");

// var content ="Hello World..";

createRoot(root).render(content);