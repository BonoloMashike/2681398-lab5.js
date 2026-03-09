const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Your routes here
let books = [];

app.get('/whoami', (req, res) => {
    res.status(200).json({studentNumber: "2681398"});
});

app.get('/books', (req, res) => {
    res.status(200).json(books);
});


app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    if(!book) return res.status(404).json({error: "Book not found"});
    res.status(200).json(book);
});

app.post('/book', ( req, res) => {
    const{id, title, details} = req.body;
    if(!id || title) return res.status(400).json({error : "Missing reuquired fields"});
    const newBook = {id, tiitle, detials : details || []};
    books.push(newBook);
    res.status(201).json(newBook);
})

app.put('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === req.params.id);
    if( index === -1) return res.status(404).json({error : "Book not found"});
    books[index] = {...books[index], ...req.body};
    res.status(200).json(books[index]);
});

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === req.params.id);
    if(index === -1) return res.status(404).json({error: "Books not found"});
    books.splice(index, 1);
    res.status(204).send();
});

app.post('/books/:id/details', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    if(!book) return res.status(404).json({error: "Book not found"});
    book.detials.push(res.body);
    res.status(201).json(book);
});

app.delete('/books/:id/details/:detailId', (req, res) => {
     const book = books.find(b => b.id === req.params.id);
    if(!book) return res.status(404).json({error: "Book or detail not found"});
     const detailIndex = book.detials.findIndex(d => d.id === req.params.detailId);
    if(detailIndex === -1) return res.status(404).json({error: "Book or detail not found"});
    book.detials.splice(detailIndex, 1);
    res.status(204).send();
});



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
