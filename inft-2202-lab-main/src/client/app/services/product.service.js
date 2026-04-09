function resolveBaseUrl(baseUrl) {
    if (baseUrl) {
        return baseUrl.replace(/\/$/, "");
    }

    if (typeof window !== "undefined" && window.location?.origin) {
        return window.location.origin;
    }

    return "";
}

export function ProductService(baseUrl) {
    this.baseUrl = `${resolveBaseUrl(baseUrl)}/api/products`;
}

ProductService.prototype.listProducts = async function(page = 1, perPage = 5) {
    try {
        const url = new URL(this.baseUrl);
        url.searchParams.append('page', page);
        url.searchParams.append('perPage', perPage);

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        });

        const responseText = await response.text();

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}. Response: ${responseText}`);
        }

        // Try to parse the response as JSON
        const result = JSON.parse(responseText);
        return result;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};

ProductService.prototype.getProduct = async function(_id) {
    try {
        const url = new URL(`${this.baseUrl}/${_id}`);

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'  
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
};

ProductService.prototype.createProduct = async function(product) {
    try {
        const url = new URL(this.baseUrl);

        const response = await fetch(url.toString(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'  
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating product:', error);
        throw error;
    }
};

ProductService.prototype.updateProduct = async function(_id, product) {
    try {
        const url = new URL(`${this.baseUrl}/${_id}`);

        const response = await fetch(url.toString(), {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

ProductService.prototype.deleteProduct = async function(_id) {
    try {
        const url = new URL(`${this.baseUrl}/${_id}`);

        const response = await fetch(url.toString(), {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // The API returns 204 No Content for successful deletion
        return true;
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};
