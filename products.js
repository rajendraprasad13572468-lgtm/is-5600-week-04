// products.js
const fs = require('fs').promises
const path = require('path')

const productsFile = path.join(__dirname, 'data/full-products.json')




/**
 * List all products
 * @returns {Promise<Array>}
 */
async function list (options = {}) {
  const { offset = 0, limit = 25 , tag} = options
  const data = await fs.readFile(productsFile)

  return JSON.parse(data)
  .filter(product=> {
    if(!tag){
        return product
    }
    return product.tags.find(({title}) => title == tag)
  })
  .slice(offset, offset + limit) // Slice the products
}

// products.js

/**
 * Get a single product
 * @param {string} id
 * @returns {Promise<object>}
 */
async function get (id) {
  const products = JSON.parse(await fs.readFile(productsFile))

  // Loop through the products and return the product with the matching id
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i]
    }
  }

   
  return null;
}


/**
 * Minimal stub to update a product. Logs and returns merged object.
 * @param {string} id
 * @param {object} data
 */
async function updateProduct (id, data) {
  console.log('updateProduct called for', id)
 
  return Object.assign({ id }, data)
}

/**
 * Minimal stub to delete a product. Logs and returns true.
 * @param {string} id
 */
async function deleteProduct (id) {
  console.log('deleteProduct called for', id)
  
  return true
}

module.exports = {
  list,
  get,
  updateProduct,
  deleteProduct,
}