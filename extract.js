const fs = require('fs');

function removeComments(sql) {
    return sql
        .replace(/--.*$/gm, '')              // remove single-line comments
        .replace(/\/\*[\s\S]*?\*\//g, '');   // remove block comments
}

function extractStatements(content, type) {
    const regexMap = {
        create: /CREATE\s+TABLE[\s\S]*?;/gi,
        insert: /INSERT\s+INTO[\s\S]*?;/gi
    };

    return content.match(regexMap[type]) || [];
}

function main() {
    const inputFile = process.argv[2] || 'input.sql';

    // Output files
    const createFile = 'create_tables.sql';
    const insertFile = 'insert_statements.sql';

    let content = fs.readFileSync(inputFile, 'utf-8');
    content = removeComments(content);

    // Extract
    const createStatements = extractStatements(content, 'create');
    const insertStatements = extractStatements(content, 'insert');

    // Write CREATE TABLE file
    fs.writeFileSync(createFile, createStatements.join('\n\n'), 'utf-8');

    // Write INSERT file
    fs.writeFileSync(insertFile, insertStatements.join('\n\n'), 'utf-8');

    console.log(`✅ CREATE TABLE: ${createStatements.length} statements → ${createFile}`);
    console.log(`✅ INSERT INTO: ${insertStatements.length} statements → ${insertFile}`);
}

main();